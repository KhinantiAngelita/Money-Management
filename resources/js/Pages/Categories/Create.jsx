import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow } from '@/utils/formStyles';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({ name: '', type: 'expense', color: '#0D9488' });
    const submit = (e) => { e.preventDefault(); post(route('categories.store')); };

    return (
        <AppLayout title="Tambah Kategori">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Nama Kategori</label>
                            <input type="text" value={data.name} onChange={e => setData('name', e.target.value)}
                                placeholder="cth. Makan & Minum" style={IS} className="gl-input" />
                            {errors.name && <p style={errStyle}>{errors.name}</p>}
                        </div>

                        <div style={fieldWrap}>
                            <label style={labelStyle}>Jenis</label>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                {[
                                    { v: 'income',  l: 'Pemasukan',   c: 'var(--c-income)',  b: 'var(--c-income-soft)'  },
                                    { v: 'expense', l: 'Pengeluaran', c: 'var(--c-expense)', b: 'var(--c-expense-soft)' },
                                ].map(({ v, l, c, b }) => (
                                    <button key={v} type="button" onClick={() => setData('type', v)} style={{
                                        flex: 1, padding: '9px', borderRadius: '8px', fontSize: '13px', cursor: 'pointer',
                                        border: data.type === v ? `1px solid ${c}` : '1px solid var(--c-card-border)',
                                        background: data.type === v ? b : 'transparent',
                                        color: data.type === v ? c : 'var(--c-text-2)',
                                        transition: 'all 0.15s',
                                    }}>{l}</button>
                                ))}
                            </div>
                        </div>

                        <div style={{ ...fieldWrap, marginBottom: '20px' }}>
                            <label style={labelStyle}>Warna</label>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <input type="color" value={data.color} onChange={e => setData('color', e.target.value)}
                                    style={{ width: '40px', height: '36px', borderRadius: '8px', border: '1px solid var(--c-input-border)', background: 'var(--c-input)', cursor: 'pointer', padding: '2px' }} />
                                <span style={{ fontSize: '12px', color: 'var(--c-text-2)', fontFamily: 'monospace' }}>{data.color}</span>
                            </div>
                        </div>

                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Kategori'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}