import { useEffect } from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import useTheme from '@/hooks/useTheme';
import { Sun, Moon } from 'lucide-react';

const IS = { width: '100%', background: 'var(--c-input)', border: '1px solid var(--c-input-border)', borderRadius: '8px', padding: '10px 12px', fontSize: '13px', color: 'var(--c-text-1)', outline: 'none' };
const label = { display: 'block', fontSize: '11px', color: 'var(--c-text-2)', marginBottom: '6px', letterSpacing: '0.3px' };
const err = { fontSize: '11px', color: 'var(--c-expense)', marginTop: '4px' };

export default function Login({ status, canResetPassword }) {
    const { isDark, toggle } = useTheme();
    const { data, setData, post, processing, errors, reset } = useForm({ email: '', password: '', remember: false });
    useEffect(() => () => reset('password'), []);

    return (
        <div style={{ minHeight: '100vh', background: 'var(--c-bg)', backgroundImage: 'var(--c-page-gradient)', backgroundAttachment: 'fixed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '64px', padding: '40px 24px', fontFamily: "'Inter', sans-serif", color: 'var(--c-text-1)' }}>
            <Head title="Masuk" />

            {/* Theme toggle */}
            <button onClick={toggle} style={{ position: 'fixed', top: '16px', right: '16px', width: '36px', height: '36px', borderRadius: '10px', background: 'var(--c-btn-cancel-bg)', border: '1px solid var(--c-btn-cancel-border)', color: 'var(--c-text-2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Left panel */}
            <div style={{ flex: 1, maxWidth: '360px', display: 'none' }} className="auth-left">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '36px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg,#0D9488,#065F52)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: 700, color: 'white' }}>K</div>
                    <span style={{ fontSize: '16px', fontWeight: 600 }}>Keuangan Pribadi</span>
                </div>
                <h1 style={{ fontSize: '28px', fontWeight: 700, lineHeight: 1.3, marginBottom: '12px' }}>
                    Kelola keuanganmu<br />dengan <span style={{ color: 'var(--c-accent-bright)' }}>lebih cerdas</span>
                </h1>
                <p style={{ fontSize: '13px', color: 'var(--c-text-2)', lineHeight: 1.7, marginBottom: '32px' }}>
                    Catat pemasukan, pengeluaran, dan pantau target tabunganmu dalam satu tempat.
                </p>
                {['Lacak transaksi harian dengan mudah','Anggaran per kategori dengan alert','Target tabungan dengan progress visual','Laporan bulanan yang mudah dibaca'].map(f => (
                    <div key={f} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                        <div style={{ width: '22px', height: '22px', borderRadius: '6px', flexShrink: 0, background: 'var(--c-accent-soft)', border: '1px solid var(--c-accent-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', color: 'var(--c-accent-bright)' }}>✓</div>
                        <span style={{ fontSize: '13px', color: 'var(--c-text-2)' }}>{f}</span>
                    </div>
                ))}
            </div>

            {/* Card */}
            <div className="anim-scale-in" style={{ width: '100%', maxWidth: '380px', borderRadius: '16px', padding: '32px 28px', position: 'relative', overflow: 'hidden', background: 'var(--c-card)', border: '1px solid var(--c-card-border)', backdropFilter: 'blur(24px)', WebkitBackdropFilter: 'blur(24px)', boxShadow: 'inset 0 1px 0 var(--c-card-inset), var(--c-shadow)' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, var(--c-card-inset), transparent)' }} />

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg,#0D9488,#065F52)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'white' }}>K</div>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>Keuangan Pribadi</span>
                </div>

                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>Masuk</h2>
                <p style={{ fontSize: '12px', color: 'var(--c-text-2)', marginBottom: '24px' }}>Selamat datang kembali 👋</p>

                {status && <div style={{ marginBottom: '16px', padding: '10px 12px', borderRadius: '8px', background: 'var(--c-income-soft)', border: '1px solid var(--c-income)', fontSize: '12px', color: 'var(--c-income)' }}>{status}</div>}

                <form onSubmit={e => { e.preventDefault(); post(route('login')); }}>
                    {[
                        { label: 'Email', key: 'email', type: 'email', placeholder: 'kamu@email.com' },
                        { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' },
                    ].map(({ label: l, key, type, placeholder }) => (
                        <div key={key} style={{ marginBottom: '14px' }}>
                            <label style={label}>{l}</label>
                            <input type={type} value={data[key]} onChange={e => setData(key, e.target.value)}
                                placeholder={placeholder} style={IS} className="gl-input" />
                            {errors[key] && <p style={err}>{errors[key]}</p>}
                        </div>
                    ))}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                        <label style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--c-text-2)', cursor: 'pointer' }}>
                            <input type="checkbox" checked={data.remember} onChange={e => setData('remember', e.target.checked)} style={{ accentColor: '#0D9488', width: '13px', height: '13px' }} />
                            Ingat saya
                        </label>
                        {canResetPassword && (
                            <Link href={route('password.request')} style={{ fontSize: '12px', color: 'var(--c-accent-bright)' }}>Lupa password?</Link>
                        )}
                    </div>

                    <button type="submit" disabled={processing} className="btn-primary" style={{ width: '100%', background: processing ? 'rgba(13,148,136,0.4)' : 'linear-gradient(135deg,#0D9488,#0A7A70)', color: 'white', border: 'none', borderRadius: '9px', padding: '11px', fontSize: '13px', fontWeight: 600, cursor: processing ? 'not-allowed' : 'pointer', boxShadow: processing ? 'none' : 'var(--c-shadow-btn)', marginBottom: '18px' }}>
                        {processing ? 'Masuk...' : 'Masuk'}
                    </button>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                        <div style={{ flex: 1, height: '1px', background: 'var(--c-divider)' }} />
                        <span style={{ fontSize: '11px', color: 'var(--c-text-3)' }}>atau</span>
                        <div style={{ flex: 1, height: '1px', background: 'var(--c-divider)' }} />
                    </div>
                    <p style={{ textAlign: 'center', fontSize: '12px', color: 'var(--c-text-2)' }}>
                        Belum punya akun? <Link href={route('register')} style={{ color: 'var(--c-accent-bright)', fontWeight: 500 }}>Daftar sekarang</Link>
                    </p>
                </form>
            </div>

            <style>{`
                @media (min-width: 768px) { .auth-left { display: block !important; } }
            `}</style>
        </div>
    );
}