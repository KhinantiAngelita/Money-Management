import { useState } from 'react';
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link, router } from '@inertiajs/react';
import { ArrowUpRight, ArrowDownRight, ArrowLeftRight, Pencil, Trash2 } from 'lucide-react';

const Rp = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;

export default function Index({ transactions }) {
    const [del, setDel] = useState(null);
    const destroy = (id) => {
        if (!confirm('Hapus transaksi ini?')) return;
        setDel(id);
        router.delete(route('transactions.destroy', id), { onFinish: () => setDel(null) });
    };
    const data = transactions?.data || transactions || [];

    const typeMap = {
        income:   { Icon: ArrowUpRight,    color: 'var(--c-income)',   bg: 'var(--c-income-soft)',   sign: '+' },
        expense:  { Icon: ArrowDownRight,  color: 'var(--c-expense)',  bg: 'var(--c-expense-soft)',  sign: '-' },
        transfer: { Icon: ArrowLeftRight,  color: 'var(--c-transfer)', bg: 'var(--c-transfer-soft)', sign: '' },
    };

    return (
        <AppLayout title="Transaksi" action={{ href: route('transactions.create'), label: 'Tambah' }}>
            <GlassCard>
                {data.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '48px 0' }}>
                        <p style={{ fontSize: '13px', color: 'var(--c-text-2)', marginBottom: '14px' }}>Belum ada transaksi.</p>
                        <Link href={route('transactions.create')} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', borderRadius: '9px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, boxShadow: 'var(--c-shadow-btn)' }}>
                            Tambah Transaksi
                        </Link>
                    </div>
                ) : data.map((t, i) => {
                    const { Icon, color, bg, sign } = typeMap[t.type] || typeMap.expense;
                    return (
                        <div key={t.id} className="row-hover anim-fade-up"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '11px 8px', borderBottom: i < data.length - 1 ? '1px solid var(--c-divider)' : 'none', borderRadius: '8px', animationDelay: `${i * 0.03}s` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Icon size={16} color={color} />
                                </div>
                                <div>
                                    <p style={{ fontSize: '13px', color: 'var(--c-text-1)', margin: 0 }}>
                                        {t.description || t.category?.name || 'Transaksi'}
                                    </p>
                                    <p style={{ fontSize: '10px', color: 'var(--c-text-3)', margin: '2px 0 0' }}>
                                        {t.account?.name} · {new Date(t.transaction_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <span style={{ fontSize: '13px', fontWeight: 600, color, whiteSpace: 'nowrap' }}>
                                    {sign}{Rp(t.amount)}
                                </span>
                                <Link href={route('transactions.edit', t.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-edit-bg)', border: '1px solid var(--c-edit-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-edit-text)' }}>
                                    <Pencil size={12} />
                                </Link>
                                <button onClick={() => destroy(t.id)} disabled={del === t.id} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-danger-bg)', border: '1px solid var(--c-danger-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-danger-text)', cursor: 'pointer' }}>
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    );
                })}
            </GlassCard>
        </AppLayout>
    );
}