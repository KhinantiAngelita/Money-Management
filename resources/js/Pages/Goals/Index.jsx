import { useState } from 'react';
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link, router } from '@inertiajs/react';
import { PiggyBank, Pencil, Trash2 } from 'lucide-react';

const Rp = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;

export default function Index({ goals }) {
    const [del, setDel] = useState(null);
    const destroy = (id) => {
        if (!confirm('Hapus target ini?')) return;
        setDel(id);
        router.delete(route('goals.destroy', id), { onFinish: () => setDel(null) });
    };

    return (
        <AppLayout title="Target Tabungan" action={{ href: route('goals.create'), label: 'Tambah Target' }}>
            {goals.length === 0 ? (
                <GlassCard>
                    <div style={{ textAlign: 'center', padding: '48px 0' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--c-accent-soft)', border: '1px solid var(--c-accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                            <PiggyBank size={22} color="var(--c-accent-bright)" />
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--c-text-2)', marginBottom: '14px' }}>Belum ada target tabungan.</p>
                        <Link href={route('goals.create')} className="btn-primary" style={{ display: 'inline-block', background: 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', borderRadius: '9px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, boxShadow: 'var(--c-shadow-btn)' }}>
                            Buat Target
                        </Link>
                    </div>
                </GlassCard>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px' }}>
                    {goals.map((g, i) => {
                        const pct = g.target_amount > 0 ? Math.min(100, Math.round((g.current_amount / g.target_amount) * 100)) : 0;
                        const done = pct >= 100;
                        return (
                            <GlassCard key={g.id} hero={done} hoverable
                                className="anim-fade-up" style={{ animationDelay: `${i * 0.05}s` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '14px' }}>
                                    <div>
                                        <p style={{ fontSize: '14px', fontWeight: 600, color: 'var(--c-text-1)', margin: 0 }}>{g.name}</p>
                                        {g.target_date && (
                                            <p style={{ fontSize: '10px', color: 'var(--c-text-3)', margin: '3px 0 0' }}>
                                                Target: {new Date(g.target_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                            </p>
                                        )}
                                    </div>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        <Link href={route('goals.edit', g.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-edit-bg)', border: '1px solid var(--c-edit-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-edit-text)' }}>
                                            <Pencil size={12} />
                                        </Link>
                                        <button onClick={() => destroy(g.id)} disabled={del === g.id} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-danger-bg)', border: '1px solid var(--c-danger-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-danger-text)', cursor: 'pointer' }}>
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontSize: '12px', color: 'var(--c-text-2)' }}>{Rp(g.current_amount)}</span>
                                    <span style={{ fontSize: '12px', fontWeight: 700, color: done ? 'var(--c-accent-bright)' : 'var(--c-text-1)' }}>{pct}%</span>
                                </div>
                                <div style={{ height: '6px', background: 'var(--c-divider)', borderRadius: '99px', overflow: 'hidden', marginBottom: '8px' }}>
                                    <div style={{ height: '100%', width: `${pct}%`, borderRadius: '99px', background: done ? 'linear-gradient(90deg,#0D9488,#2DD4BF)' : 'linear-gradient(90deg,#7C3AED,#A78BFA)', transition: 'width 0.7s ease' }} />
                                </div>
                                <p style={{ fontSize: '11px', color: 'var(--c-text-3)', margin: 0 }}>Target: {Rp(g.target_amount)}</p>
                                {done && <p style={{ fontSize: '11px', color: 'var(--c-accent-bright)', marginTop: '6px', fontWeight: 500 }}>🎉 Target tercapai!</p>}
                            </GlassCard>
                        );
                    })}
                </div>
            )}
        </AppLayout>
    );
}