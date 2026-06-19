import { useState } from 'react';
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link, router } from '@inertiajs/react';
import { Wallet, CreditCard, Smartphone, Banknote, Pencil, Trash2 } from 'lucide-react';

const Rp = (n) => `Rp ${Number(n).toLocaleString('id-ID')}`;
const ICONS = { cash: Banknote, bank: Wallet, e_wallet: Smartphone, credit_card: CreditCard };
const LABELS = { cash: 'Tunai', bank: 'Bank', e_wallet: 'E-Wallet', credit_card: 'Kartu Kredit' };

export default function Index({ accounts }) {
    const [del, setDel] = useState(null);
    const destroy = (id) => {
        if (!confirm('Hapus akun ini?')) return;
        setDel(id);
        router.delete(route('accounts.destroy', id), { onFinish: () => setDel(null) });
    };

    return (
        <AppLayout title="Dompet" action={{ href: route('accounts.create'), label: 'Tambah Akun' }}>
            <GlassCard hero style={{ marginBottom: '16px' }}>
                <p style={{ fontSize: '10px', color: 'var(--c-text-2)', textTransform: 'uppercase', letterSpacing: '0.8px', margin: '0 0 6px' }}>Total Semua Akun</p>
                <p style={{ fontSize: '26px', fontWeight: 700, color: 'var(--c-accent-bright)', margin: 0 }}>
                    {Rp(accounts.reduce((s, a) => s + Number(a.balance), 0))}
                </p>
            </GlassCard>

            {accounts.length === 0 ? (
                <GlassCard>
                    <div style={{ textAlign: 'center', padding: '40px 0' }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '14px', background: 'var(--c-accent-soft)', border: '1px solid var(--c-accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 14px' }}>
                            <Wallet size={22} color="var(--c-accent-bright)" />
                        </div>
                        <p style={{ fontSize: '13px', color: 'var(--c-text-2)', marginBottom: '16px' }}>Belum ada akun. Tambah dompet atau rekening.</p>
                        <Link href={route('accounts.create')} className="btn-primary" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', borderRadius: '9px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, boxShadow: 'var(--c-shadow-btn)' }}>
                            Tambah Akun
                        </Link>
                    </div>
                </GlassCard>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
                    {accounts.map((acc, i) => {
                        const Icon = ICONS[acc.type] || Wallet;
                        return (
                            <GlassCard key={acc.id} hoverable
                                style={{ animationDelay: `${i * 0.05}s` }}
                                className="anim-fade-up">
                                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '14px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <div style={{ width: '38px', height: '38px', borderRadius: '11px', background: 'var(--c-accent-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                            <Icon size={18} color="var(--c-accent-bright)" />
                                        </div>
                                        <div>
                                            <p style={{ fontSize: '13px', fontWeight: 600, color: 'var(--c-text-1)', margin: 0 }}>{acc.name}</p>
                                            <p style={{ fontSize: '11px', color: 'var(--c-text-3)', margin: '2px 0 0' }}>{LABELS[acc.type]}</p>
                                        </div>
                                    </div>
                                    <div style={{ display: 'flex', gap: '4px' }}>
                                        <Link href={route('accounts.edit', acc.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-edit-bg)', border: '1px solid var(--c-edit-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-edit-text)' }}>
                                            <Pencil size={12} />
                                        </Link>
                                        <button onClick={() => destroy(acc.id)} disabled={del === acc.id} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-danger-bg)', border: '1px solid var(--c-danger-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-danger-text)', cursor: 'pointer' }}>
                                            <Trash2 size={12} />
                                        </button>
                                    </div>
                                </div>
                                <p style={{ fontSize: '20px', fontWeight: 700, color: 'var(--c-accent-bright)', margin: 0 }}>{Rp(acc.balance)}</p>
                                <p style={{ fontSize: '10px', color: 'var(--c-text-3)', margin: '4px 0 0' }}>{acc.currency}</p>
                            </GlassCard>
                        );
                    })}
                </div>
            )}
        </AppLayout>
    );
}