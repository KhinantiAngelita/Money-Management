import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow } from '@/utils/formStyles';

export default function Edit({ category }) {
    const { data, setData, put, processing, errors } = useForm({ name: category.name, type: category.type, color: category.color || '#0D9488' });
    const submit = (e) => { e.preventDefault(); put(route('categories.update', category.id)); };

    return (
        <AppLayout title="Edit Kategori">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Nama Kategori</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} style={IS} className="gl-input" />
                            {errors.name && <p style={errStyle}>{errors.name}</p>}
                        </div>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Jenis</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {[['income','Pemasukan','var(--c-income)','var(--c-income-soft)'],['expense','Pengeluaran','var(--c-expense)','var(--c-expense-soft)']].map(([v,l,c,b]) => (
                                    <button key={v} type="button" onClick={() => setData('type', v)} style={{ flex:1, padding:'9px', borderRadius:'8px', fontSize:'13px', cursor:'pointer', border: data.type===v ? `1px solid ${c}` : '1px solid var(--c-card-border)', background: data.type===v ? b : 'transparent', color: data.type===v ? c : 'var(--c-text-2)', transition:'all 0.15s' }}>{l}</button>
                                ))}
                            </div>
                        </div>
                        <div style={{ ...fieldWrap, marginBottom: '20px' }}>
                            <label style={labelStyle}>Warna</label>
                            <input type="color" value={data.color} onChange={e => setData('color', e.target.value)}
                                style={{ width:'40px', height:'36px', borderRadius:'8px', border:'1px solid var(--c-input-border)', background:'var(--c-input)', cursor:'pointer', padding:'2px' }} />
                        </div>
                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}