import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow, optBg } from '@/utils/formStyles';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({ name: '', type: 'bank', balance: '', currency: 'IDR' });
    const submit = (e) => { e.preventDefault(); post(route('accounts.store')); };

    return (
        <AppLayout title="Tambah Akun">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        {[
                            { label: 'Nama Akun', key: 'name', type: 'text', placeholder: 'cth. BCA Utama' },
                            { label: 'Saldo Awal (Rp)', key: 'balance', type: 'number', placeholder: '0' },
                        ].map(({ label, key, type, placeholder }) => (
                            <div key={key} style={fieldWrap}>
                                <label style={labelStyle}>{label}</label>
                                <input type={type} value={data[key]} onChange={e => setData(key, e.target.value)}
                                    placeholder={placeholder} style={IS} className="gl-input" />
                                {errors[key] && <p style={errStyle}>{errors[key]}</p>}
                            </div>
                        ))}

                        <div style={fieldWrap}>
                            <label style={labelStyle}>Jenis Akun</label>
                            <select value={data.type} onChange={e => setData('type', e.target.value)} style={IS} className="gl-input">
                                {[['bank','Bank'],['cash','Tunai'],['e_wallet','E-Wallet'],['credit_card','Kartu Kredit']].map(([v,l]) => (
                                    <option key={v} value={v} style={optBg}>{l}</option>
                                ))}
                            </select>
                        </div>

                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Akun'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}