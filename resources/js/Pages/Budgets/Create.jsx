import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow, optBg } from '@/utils/formStyles';

const MONTHS = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];

export default function Create({ categories }) {
    const now = new Date();
    const { data, setData, post, processing, errors } = useForm({
        category_id: '', amount: '', month: now.getMonth() + 1, year: now.getFullYear(),
    });
    const submit = (e) => { e.preventDefault(); post(route('budgets.store')); };

    return (
        <AppLayout title="Tambah Anggaran">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Kategori</label>
                            <select value={data.category_id} onChange={e => setData('category_id', e.target.value)} style={IS} className="gl-input">
                                <option value="" style={optBg}>Pilih kategori</option>
                                {categories?.map(c => <option key={c.id} value={c.id} style={optBg}>{c.name}</option>)}
                            </select>
                            {errors.category_id && <p style={errStyle}>{errors.category_id}</p>}
                        </div>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Batas Anggaran (Rp)</label>
                            <input type="number" value={data.amount} onChange={e => setData('amount', e.target.value)}
                                placeholder="0" style={IS} className="gl-input" />
                            {errors.amount && <p style={errStyle}>{errors.amount}</p>}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
                            <div>
                                <label style={labelStyle}>Bulan</label>
                                <select value={data.month} onChange={e => setData('month', e.target.value)} style={IS} className="gl-input">
                                    {MONTHS.map((m, i) => <option key={i} value={i+1} style={optBg}>{m}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={labelStyle}>Tahun</label>
                                <input type="number" value={data.year} onChange={e => setData('year', e.target.value)} style={IS} className="gl-input" />
                            </div>
                        </div>
                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Anggaran'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}