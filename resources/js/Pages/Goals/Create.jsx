// Create.jsx
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow } from '@/utils/formStyles';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({ name: '', target_amount: '', current_amount: '0', target_date: '' });
    const submit = (e) => { e.preventDefault(); post(route('goals.store')); };

    return (
        <AppLayout title="Tambah Target">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        {[
                            { label: 'Nama Target', key: 'name', type: 'text', placeholder: 'cth. Dana Darurat' },
                            { label: 'Target Jumlah (Rp)', key: 'target_amount', type: 'number', placeholder: '0' },
                            { label: 'Sudah Terkumpul (Rp)', key: 'current_amount', type: 'number', placeholder: '0' },
                        ].map(({ label, key, type, placeholder }) => (
                            <div key={key} style={fieldWrap}>
                                <label style={labelStyle}>{label}</label>
                                <input type={type} value={data[key]} onChange={e => setData(key, e.target.value)}
                                    placeholder={placeholder} style={IS} className="gl-input" />
                                {errors[key] && <p style={errStyle}>{errors[key]}</p>}
                            </div>
                        ))}
                        <div style={{ ...fieldWrap, marginBottom: '20px' }}>
                            <label style={labelStyle}>Tanggal Target (opsional)</label>
                            <input type="date" value={data.target_date} onChange={e => setData('target_date', e.target.value)}
                                style={{ ...IS, colorScheme: 'auto' }} className="gl-input" />
                        </div>
                        <div style={btnRow}>
                            <button type="button" onClick={() => history.back()} style={btnCancel}>Batal</button>
                            <button type="submit" disabled={processing} className="btn-primary" style={btnPrimary(processing)}>
                                {processing ? 'Menyimpan...' : 'Simpan Target'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}