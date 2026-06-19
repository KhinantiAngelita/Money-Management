// Edit.jsx
import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow } from '@/utils/formStyles';

export default function Edit({ goal }) {
    const { data, setData, put, processing, errors } = useForm({
        name: goal.name, target_amount: goal.target_amount,
        current_amount: goal.current_amount, target_date: goal.target_date?.split('T')[0] || '',
    });
    const submit = (e) => { e.preventDefault(); put(route('goals.update', goal.id)); };

    return (
        <AppLayout title="Edit Target">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <form onSubmit={submit}>
                        {[
                            { label: 'Nama Target', key: 'name', type: 'text' },
                            { label: 'Target Jumlah (Rp)', key: 'target_amount', type: 'number' },
                            { label: 'Sudah Terkumpul (Rp)', key: 'current_amount', type: 'number' },
                        ].map(({ label, key, type }) => (
                            <div key={key} style={fieldWrap}>
                                <label style={labelStyle}>{label}</label>
                                <input type={type} value={data[key]} onChange={e => setData(key, e.target.value)}
                                    style={IS} className="gl-input" />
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
                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                            </button>
                        </div>
                    </form>
                </GlassCard>
            </div>
        </AppLayout>
    );
}