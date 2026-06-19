import { Head, Link, useForm } from '@inertiajs/react';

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

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <div style={pageStyle}>
            <Head title="Verifikasi Email" />
            <div style={{
                width: '100%', maxWidth: '420px',
                borderRadius: '16px', padding: '36px 28px',
                position: 'relative', overflow: 'hidden',
                background: 'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)',
                border: '1px solid rgba(255,255,255,0.1)',
                backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.12), 0 8px 40px rgba(0,0,0,0.4)',
                textAlign: 'center',
            }}>
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent)' }} />

                {/* Icon */}
                <div style={{
                    width: '56px', height: '56px', borderRadius: '16px',
                    background: 'rgba(13,148,136,0.15)',
                    border: '1px solid rgba(13,148,136,0.25)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '24px', margin: '0 auto 20px',
                }}>📧</div>

                <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '10px' }}>Verifikasi Email</h2>
                <p style={{ fontSize: '12px', color: 'rgba(180,195,230,0.45)', lineHeight: 1.7, marginBottom: '20px' }}>
                    Terima kasih sudah mendaftar! Sebelum mulai, tolong verifikasi email kamu dengan klik link yang sudah kami kirim. Cek folder spam jika tidak ada di inbox.
                </p>

                {status === 'verification-link-sent' && (
                    <div style={{ marginBottom: '20px', padding: '10px 12px', borderRadius: '8px', background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', fontSize: '12px', color: '#34D399' }}>
                        Link verifikasi baru sudah dikirim ke email kamu.
                    </div>
                )}

                <form onSubmit={submit}>
                    <button type="submit" disabled={processing} style={{
                        width: '100%',
                        background: processing ? 'rgba(13,148,136,0.4)' : 'linear-gradient(135deg, #0D9488, #0A7A70)',
                        color: 'white', border: 'none', borderRadius: '9px',
                        padding: '11px', fontSize: '13px', fontWeight: 600,
                        cursor: processing ? 'not-allowed' : 'pointer',
                        boxShadow: processing ? 'none' : '0 0 20px rgba(13,148,136,0.3)',
                        marginBottom: '14px',
                    }}>
                        {processing ? 'Mengirim...' : 'Kirim Ulang Link Verifikasi'}
                    </button>
                </form>

                <Link
                    href={route('logout')}
                    method="post"
                    as="button"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '12px', color: 'rgba(180,195,230,0.4)' }}
                >
                    Keluar dari akun ini
                </Link>
            </div>
        </div>
    );
}