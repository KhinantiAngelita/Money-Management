import AppLayout, { GlassCard } from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';
import { IS, labelStyle, fieldWrap, errStyle, btnPrimary, btnCancel, btnRow } from '@/utils/formStyles';

export default function Edit({ budget }) {
    const { data, setData, put, processing, errors } = useForm({ amount: budget.amount });
    const submit = (e) => { e.preventDefault(); put(route('budgets.update', budget.id)); };

    return (
        <AppLayout title="Edit Anggaran">
            <div style={{ maxWidth: '480px' }}>
                <GlassCard>
                    <p style={{ fontSize: '13px', color: 'var(--c-text-2)', marginBottom: '16px' }}>
                        Kategori: <strong style={{ color: 'var(--c-text-1)' }}>{budget.category?.name}</strong>
                    </p>
                    <form onSubmit={submit}>
                        <div style={fieldWrap}>
                            <label style={labelStyle}>Batas Anggaran (Rp)</label>
                            <input type="number" value={data.amount} onChange={e => setData('amount', e.target.value)}
                                placeholder="0" style={IS} className="gl-input" />
                            {errors.amount && <p style={errStyle}>{errors.amount}</p>}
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