import { useState } from 'react';
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { Link, router } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';

export default function Index({ categories }) {
    const [del, setDel] = useState(null);
    const destroy = (id) => {
        if (!confirm('Hapus kategori ini?')) return;
        setDel(id);
        router.delete(route('categories.destroy', id), { onFinish: () => setDel(null) });
    };

    const Section = ({ title, items }) => (
        <div style={{ marginBottom: '24px' }}>
            <p style={{ fontSize: '10px', color: 'var(--c-text-2)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: '10px' }}>{title}</p>
            {items.length === 0 ? (
                <p style={{ fontSize: '12px', color: 'var(--c-text-3)', padding: '8px 0' }}>Belum ada kategori</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {items.map((c, i) => (
                        <div key={c.id} className="row-hover anim-fade-up"
                            style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderRadius: '9px', border: '1px solid var(--c-card-border)', animationDelay: `${i * 0.04}s` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: c.color || 'var(--c-accent)', flexShrink: 0 }} />
                                <span style={{ fontSize: '13px', color: 'var(--c-text-1)' }}>{c.name}</span>
                            </div>
                            <div style={{ display: 'flex', gap: '6px' }}>
                                <Link href={route('categories.edit', c.id)} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-edit-bg)', border: '1px solid var(--c-edit-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-edit-text)' }}>
                                    <Pencil size={12} />
                                </Link>
                                <button onClick={() => destroy(c.id)} disabled={del === c.id} style={{ width: '28px', height: '28px', borderRadius: '7px', background: 'var(--c-danger-bg)', border: '1px solid var(--c-danger-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-danger-text)', cursor: 'pointer' }}>
                                    <Trash2 size={12} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );

    return (
        <AppLayout title="Kategori" action={{ href: route('categories.create'), label: 'Tambah Kategori' }}>
            <div style={{ maxWidth: '600px' }}>
                <GlassCard>
                    <Section title="Pemasukan" items={categories.filter(c => c.type === 'income')} />
                    <Section title="Pengeluaran" items={categories.filter(c => c.type === 'expense')} />
                </GlassCard>
            </div>
        </AppLayout>
    );
}