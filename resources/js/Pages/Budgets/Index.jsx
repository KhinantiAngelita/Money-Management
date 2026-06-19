import { useState } from 'react';
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';

const Rp = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;
const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

export default function Index({ budgets, month, year }) {
    const [del, setDel] = useState(null);
    const destroy = (id) => {
        if (!confirm('Hapus anggaran ini?')) return;
        setDel(id);
        router.delete(route('budgets.destroy', id), { onFinish: () => setDel(null) });
    };

    const barColor = (pct) =>
        pct >= 90 ? 'linear-gradient(90deg,#DC2626,#F87171)'
        : pct >= 70 ? 'linear-gradient(90deg,#D97706,#FCD34D)'
        : 'linear-gradient(90deg,#0D9488,#2DD4BF)';

    const pctColor = (pct) =>
        pct >= 90 ? 'var(--c-expense)' : pct >= 70 ? '#F59E0B' : 'var(--c-income)';

    return (
        <AppLayout title="Anggaran" action={{ href: route('budgets.create'), label: 'Tambah Anggaran' }}>
            <div style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--c-text-2)' }}>Periode:</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--c-accent-bright)' }}>{MONTHS[month - 1]} {year}</span>
            </div>

            {budgets.length === 0 ? (
                <GlassCard>
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <p style={{ fontSize: '13px', color: 'var(--c-text-2)', marginBottom: '14px' }}>Belum ada anggaran bulan ini.</p>
                        <Link href={route('budgets.create')} className="btn-primary" style={{ display: 'inline-block', background: 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', borderRadius: '9px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, boxShadow: 'var(--c-shadow-btn)' }}>
                            Buat Anggaran
                        </Link>
                    </div>
                </GlassCard>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '640px' }}>
                    {budgets.map((b, i) => (
                        <GlassCard key={b.id} hoverable className="anim-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                                <div>
                                    <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--c-text-1)', margin: 0 }}>{b.category?.name}</p>
                                    <p style={{ fontSize: '11px', color: 'var(--c-text-3)', margin: '3px 0 0' }}>
                                        {Rp(b.spent)} dari {Rp(b.amount)}
                                    </p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                    <span style={{ fontSize: '14px', fontWeight: 700, color: pctColor(b.percentage) }}>
                                        {b.percentage}%
                                    </span>
                                    <button onClick={() => destroy(b.id)} disabled={del === b.id} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-danger-bg)', border: '1px solid var(--c-danger-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-danger-text)', cursor: 'pointer' }}>
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            </div>
                            <div style={{ height: '6px', background: 'var(--c-divider)', borderRadius: '99px', overflow: 'hidden' }}>
                                <div style={{ height: '100%', width: `${b.percentage}%`, borderRadius: '99px', background: barColor(b.percentage), transition: 'width 0.7s ease' }} />
                            </div>
                            {b.remaining < 0 && (
                                <p style={{ fontSize: '11px', color: 'var(--c-expense)', marginTop: '6px' }}>
                                    Melebihi anggaran {Rp(Math.abs(b.remaining))}
                                </p>
                            )}
                        </GlassCard>
                    ))}
                </div>
            )}
        </AppLayout>
    );
}