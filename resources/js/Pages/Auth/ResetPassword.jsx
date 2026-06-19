import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

const inputStyle = {
    width: '100%',
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.1)',
    borderRadius: '8px',
    padding: '10px 12px',
    fontSize: '13px',
    color: '#E8EEFF',
    outline: 'none',
};
const focusIn = (e) => { e.target.style.borderColor = 'rgba(13,148,136,0.5)'; e.target.style.boxShadow = '0 0 0 3px rgba(13,148,136,0.1)'; };
const focusOut = (e) => { e.target.style.borderColor = 'rgba(255,255,255,0.1)'; e.target.style.boxShadow = 'none'; };

const pageStyle = {
    minHeight: '100vh',
    background: '#080E1C',
    backgroundImage: `
        radial-gradient(ellipse 70% 60% at 10% -10%, rgba(13,148,136,0.35) 0%, transparent 55%),
        radial-gradient(ellipse 50% 50% at 95% 110%, rgba(13,80,148,0.3) 0%, transparent 55%),
        radial-gradient(ellipse 35% 35% at 55% 45%, rgba(99,40,180,0.12) 0%, transparent 50%)
    `,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '40px 24px', fontFamily: "'Inter', sans-serif", color: '#E8EEFF',
};

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    useEffect(() => {
        return () => reset('password', 'password_confirmation');
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('password.store'));
    };

    return (
        <div style={pageStyle}>
            <Head title="Reset Password" />
            <div style={{
                width: '100%', maxWidth: '400px',
                borderRadius: '16px', padding: '32px 28px',
                position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 40px rgba(0,0,0,0.4)',
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, #0D9488, #065F52)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'white' }}>K</div>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Keuangan Pribadi</span>
                </div>

                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>Reset Password</h2>
                <p style={{ fontSize: '12px', color: 'rgba(180,195,230,0.45)', marginBottom: '24px', lineHeight: 1.6 }}>
                    Buat password baru untuk akunmu.
                </p>

                <form onSubmit={submit}>
                    {[
                        { label: 'Email', key: 'email', type: 'email', placeholder: 'kamu@email.com' },
                        { label: 'Password Baru', key: 'password', type: 'password', placeholder: '••••••••' },
                        { label: 'Konfirmasi Password', key: 'password_confirmation', type: 'password', placeholder: '••••••••' },
                    ].map(({ label, key, type, placeholder }) => (
                        <div key={key} style={{ marginBottom: '14px' }}>
                            <label style={{ display: 'block', fontSize: '11px', color: 'rgba(180,195,230,0.5)', marginBottom: '6px' }}>{label}</label>
                            <input
                                type={type}
                                value={data[key]}
                                onChange={e => setData(key, e.target.value)}
                                placeholder={placeholder}
                                style={inputStyle}
                                onFocus={focusIn} onBlur={focusOut}
                            />
                            {errors[key] && <p style={{ fontSize: '11px', color: '#F87171', marginTop: '4px' }}>{errors[key]}</p>}
                        </div>
                    ))}

                    <button type="submit" disabled={processing} style={{
                        width: '100%', marginTop: '6px',
                        background: processing ? 'rgba(13,148,136,0.4)' : 'linear-gradient(135deg, #0D9488, #0A7A70)',
                        color: 'white', border: 'none', borderRadius: '9px',
                        padding: '11px', fontSize: '13px', fontWeight: 600,
                        cursor: processing ? 'not-allowed' : 'pointer',
                        boxShadow: processing ? 'none' : '0 0 20px rgba(13,148,136,0.3)',
                    }}>
                        {processing ? 'Menyimpan...' : 'Simpan Password Baru'}
                    </button>
                </form>
            </div>
        </div>
    );
}