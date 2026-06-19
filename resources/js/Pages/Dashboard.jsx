import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp } from 'lucide-react';

const Rp = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;
const BAR_COLORS = [
    'linear-gradient(90deg,#0D9488,#2DD4BF)',
    'linear-gradient(90deg,#7C3AED,#A78BFA)',
    'linear-gradient(90deg,#D97706,#FCD34D)',
    'linear-gradient(90deg,#DC2626,#F87171)',
    'linear-gradient(90deg,#0369A1,#38BDF8)',
    'linear-gradient(90deg,#BE185D,#F472B6)',
];

export default function Dashboard({ totalBalance, income, expense, expenseByCategory, recentTransactions }) {
    const net = income - expense;
    const entries = Object.entries(expenseByCategory || {}).sort((a, b) => b[1] - a[1]);
    const maxVal = entries[0]?.[1] || 1;

    return (
        <AppLayout title="Dashboard" action={{ href: route('transactions.create'), label: 'Tambah Transaksi' }}>

            {/* Stats row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                <GlassCard hero hoverable>
                    <p style={{ fontSize: '10px', color: 'var(--c-text-2)', letterSpacing: '0.8px', textTransform: 'uppercase', marginBottom: '8px', margin: '0 0 8px' }}>
                        Total Saldo
                    </p>
                    <p style={{ fontSize: '26px', fontWeight: 700, letterSpacing: '-0.5px', color: 'var(--c-accent-bright)', margin: 0 }}>
                        {Rp(totalBalance)}
                    </p>
                    <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid var(--c-divider)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <TrendingUp size={13} color="var(--c-accent-bright)" />
                        <span style={{ fontSize: '11px', color: 'var(--c-text-2)' }}>Saldo gabungan semua akun</span>
                    </div>
                </GlassCard>

                <GlassCard hoverable>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                        <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--c-income-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <ArrowUpRight size={13} color="var(--c-income)" />
                        </span>
                        <p style={{ fontSize: '10px', color: 'var(--c-text-2)', letterSpacing: '0.6px', textTransform: 'uppercase', margin: 0 }}>Pemasukan</p>
                    </div>
                    <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--c-income)', margin: 0 }}>{Rp(income)}</p>
                    <p style={{ fontSize: '10px', color: 'var(--c-text-3)', marginTop: '4px' }}>Bulan ini</p>
                </GlassCard>

                <GlassCard hoverable>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '8px' }}>
                        <span style={{ width: '24px', height: '24px', borderRadius: '50%', background: 'var(--c-expense-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <ArrowDownRight size={13} color="var(--c-expense)" />
                        </span>
                        <p style={{ fontSize: '10px', color: 'var(--c-text-2)', letterSpacing: '0.6px', textTransform: 'uppercase', margin: 0 }}>Pengeluaran</p>
                    </div>
                    <p style={{ fontSize: '18px', fontWeight: 700, color: 'var(--c-expense)', margin: 0 }}>{Rp(expense)}</p>
                    <p style={{ fontSize: '10px', color: 'var(--c-text-3)', marginTop: '4px' }}>Bulan ini</p>
                </GlassCard>
            </div>

            {/* Bottom row */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {/* Category bars */}
                <GlassCard>
                    <p style={{ fontSize: '11px', color: 'var(--c-text-2)', marginBottom: '16px' }}>
                        Pengeluaran per Kategori
                    </p>
                    {entries.length === 0 ? (
                        <p style={{ fontSize: '12px', color: 'var(--c-text-3)', textAlign: 'center', padding: '20px 0' }}>
                            Belum ada data bulan ini
                        </p>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            {entries.map(([name, value], i) => (
                                <div key={name} className="anim-fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', color: 'var(--c-text-2)', marginBottom: '5px' }}>
                                        <span>{name}</span>
                                        <span>{Rp(value)}</span>
                                    </div>
                                    <div style={{ height: '5px', background: 'var(--c-divider)', borderRadius: '99px', overflow: 'hidden' }}>
                                        <div style={{ height: '100%', width: `${(value / maxVal) * 100}%`, background: BAR_COLORS[i % BAR_COLORS.length], borderRadius: '99px', transition: 'width 0.7s ease' }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                    <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid var(--c-divider)', display: 'flex', justifyContent: 'space-between', fontSize: '12px' }}>
                        <span style={{ color: 'var(--c-text-2)' }}>Selisih bersih</span>
                        <span style={{ fontWeight: 600, color: net >= 0 ? 'var(--c-income)' : 'var(--c-expense)' }}>
                            {net >= 0 ? '+' : ''}{Rp(net)}
                        </span>
                    </div>
                </GlassCard>

                {/* Recent transactions */}
                <GlassCard>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <p style={{ fontSize: '11px', color: 'var(--c-text-2)', margin: 0 }}>Transaksi Terbaru</p>
                        <Link href={route('transactions.index')} style={{ fontSize: '11px', color: 'var(--c-accent-bright)' }}>
                            Lihat semua
                        </Link>
                    </div>

                    {recentTransactions.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '24px 0' }}>
                            <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'var(--c-accent-soft)', border: '1px solid var(--c-accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
                                <Wallet size={18} color="var(--c-accent-bright)" />
                            </div>
                            <p style={{ fontSize: '12px', color: 'var(--c-text-3)', marginBottom: '12px' }}>Belum ada transaksi</p>
                            <Link href={route('transactions.create')} style={{ fontSize: '12px', color: 'var(--c-accent-bright)', border: '1px solid var(--c-accent-border)', borderRadius: '8px', padding: '6px 14px' }}>
                                Tambah sekarang
                            </Link>
                        </div>
                    ) : (
                        recentTransactions.map((t, i) => (
                            <div key={t.id} className="row-hover anim-fade-up"
                                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 4px', borderBottom: i < recentTransactions.length - 1 ? '1px solid var(--c-divider)' : 'none', animationDelay: `${i * 0.05}s` }}>
                                <div>
                                    <p style={{ fontSize: '12px', color: 'var(--c-text-1)', margin: 0 }}>
                                        {t.description || t.category?.name || 'Transaksi'}
                                    </p>
                                    <p style={{ fontSize: '10px', color: 'var(--c-text-3)', margin: '2px 0 0' }}>
                                        {t.account?.name} · {new Date(t.transaction_date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                                    </p>
                                </div>
                                <span style={{ fontSize: '12px', fontWeight: 600, color: t.type === 'income' ? 'var(--c-income)' : 'var(--c-expense)', whiteSpace: 'nowrap', marginLeft: '12px' }}>
                                    {t.type === 'income' ? '+' : '-'}{Rp(t.amount)}
                                </span>
                            </div>
                        ))
                    )}
                </GlassCard>
            </div>
        </AppLayout>
    );
}