import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow, optBg } from '@/utils/formStyles';

const TYPES = [
    { value: 'expense', label: 'Pengeluaran', color: 'var(--c-expense)', bg: 'var(--c-expense-soft)' },
    { value: 'income',  label: 'Pemasukan',   color: 'var(--c-income)',  bg: 'var(--c-income-soft)'  },
    { value: 'transfer',label: 'Transfer',    color: 'var(--c-transfer)',bg: 'var(--c-transfer-soft)'},
];

export default function Create({ accounts, categories }) {
    const { data, setData, post, processing, errors } = useForm({
        type: 'expense', account_id: accounts?.[0]?.id ?? '',
        category_id: '', amount: '', description: '',
        transaction_date: new Date().toISOString().split('T')[0],
    });
    const submit = (e) => { e.preventDefault(); post(route('transactions.store')); };
    const filteredCats = categories?.filter(c => c.type === data.type) || [];

    if (!accounts || accounts.length === 0) {
        return (
            <AppLayout title="Tambah Transaksi">
                <div style={{ maxWidth: '520px' }}>
                    <GlassCard>
                        <div style={{ textAlign: 'center', padding: '32px 0' }}>
                            <p style={{ fontSize: '14px', color: 'var(--c-text-1)', marginBottom: '6px', fontWeight: 500 }}>Belum ada akun/dompet</p>
                            <p style={{ fontSize: '12px', color: 'var(--c-text-2)', marginBottom: '20px' }}>Buat akun dulu sebelum mencatat transaksi.</p>
                            <a href={route('accounts.create')} className="btn-primary" style={{ display: 'inline-block', background: 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', borderRadius: '9px', padding: '9px 18px', fontSize: '13px', fontWeight: 500, boxShadow: 'var(--c-shadow-btn)' }}>
                                Buat Akun Sekarang
                            </a>
                        </div>
                    </GlassCard>
                </div>
            </AppLayout>
        );
    }

    return (
        <AppLayout title="Tambah Transaksi">
            <div style={{ maxWidth: '520px' }}>
                <GlassCard>
                    {/* Type toggle */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
                        {TYPES.map(t => (
                            <button key={t.value} type="button"
                                onClick={() => setData(d => ({ ...d, type: t.value, category_id: '' }))}
                                style={{ flex:1, padding:'9px 4px', borderRadius:'8px', fontSize:'12px', fontWeight:500, cursor:'pointer', transition:'all 0.15s', border: data.type===t.value ? `1px solid ${t.color}` : '1px solid var(--c-card-border)', background: data.type===t.value ? t.bg : 'transparent', color: data.type===t.value ? t.color : 'var(--c-text-2)' }}>
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={submit}>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Jumlah (Rp)</label>
                            <input type="number" value={data.amount} onChange={e => setData('amount', e.target.value)}
                                placeholder="0" style={{ ...IS, fontSize: '18px', fontWeight: 600 }} className="gl-input" />
                            {errors.amount && <p style={errStyle}>{errors.amount}</p>}
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '14px' }}>
                            <div>
                                <label style={labelStyle}>Akun</label>
                                <select value={data.account_id} onChange={e => setData('account_id', e.target.value)} style={IS} className="gl-input">
                                    {accounts.map(a => <option key={a.id} value={a.id} style={optBg}>{a.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label style={labelStyle}>Kategori</label>
                                <select value={data.category_id} onChange={e => setData('category_id', e.target.value)} style={IS} className="gl-input">
                                    <option value="" style={optBg}>{filteredCats.length ? 'Pilih kategori' : 'Belum ada'}</option>
                                    {filteredCats.map(c => <option key={c.id} value={c.id} style={optBg}>{c.name}</option>)}
                                </select>
                            </div>
                        </div>

                        <div style={fieldWrap}>
                            <label style={labelStyle}>Tanggal</label>
                            <input type="date" value={data.transaction_date} onChange={e => setData('transaction_date', e.target.value)}
                                style={{ ...IS, colorScheme: 'auto' }} className="gl-input" />
                        </div>

                        <div style={{ ...fieldWrap, marginBottom: '20px' }}>
                            <label style={labelStyle}>Catatan (opsional)</label>
                            <input type="text" value={data.description} onChange={e => setData('description', e.target.value)}
                                placeholder="cth. Makan siang di warteg" style={IS} className="gl-input" />
                        </div>

                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Transaksi'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}