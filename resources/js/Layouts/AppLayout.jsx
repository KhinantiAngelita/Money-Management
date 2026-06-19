import { useState, useEffect } from 'react';
import { Link, usePage, Head } from '@inertiajs/react';
import {
    LayoutDashboard, ArrowLeftRight, Wallet, Tag,
    ClipboardList, PiggyBank, Plus, LogOut, Menu, X, Sun, Moon,
} from 'lucide-react';
import useTheme from '@/hooks/useTheme';

const NAV = [
    { name: 'dashboard',          label: 'Dashboard', icon: LayoutDashboard },
    { name: 'transactions.index', label: 'Transaksi', icon: ArrowLeftRight },
    { name: 'accounts.index',     label: 'Dompet',    icon: Wallet },
    { name: 'categories.index',   label: 'Kategori',  icon: Tag },
    { name: 'budgets.index',      label: 'Anggaran',  icon: ClipboardList },
    { name: 'goals.index',        label: 'Target',    icon: PiggyBank },
];

export function GlassCard({ children, hero = false, hoverable = false, style = {}, onClick }) {
    return (
        <div
            onClick={onClick}
            className={hoverable ? 'card-hover' : ''}
            style={{
                borderRadius: '14px', padding: '20px',
                position: 'relative', overflow: 'hidden',
                background: `var(--c-card${hero ? '-hero' : ''})`,
                border: `1px solid var(--c-card-border${hero ? '-hero' : ''})`,
                backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
                boxShadow: `inset 0 1px 0 var(--c-card-inset${hero ? '-hero' : ''}), var(--c-shadow)`,
                transition: 'transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease, background 0.3s ease',
                ...style,
            }}
        >
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, var(--c-card-inset), transparent)',
            }} />
            {children}
        </div>
    );
}

function SidebarContent({ user, onClose }) {
    let current = '';
    try { current = route().current(); } catch (e) {}

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '0 6px 16px', borderBottom: '1px solid var(--c-sidebar-border)', marginBottom: '12px',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                        width: '30px', height: '30px', borderRadius: '9px', flexShrink: 0,
                        background: 'linear-gradient(135deg, #0D9488, #065F52)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: 700, color: 'white',
                    }}>K</div>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--c-text-1)' }}>
                        Keuangan Pribadi
                    </span>
                </div>
                {onClose && (
                    <button onClick={onClose} style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--c-text-2)', padding: '4px', display: 'flex',
                    }}>
                        <X size={16} />
                    </button>
                )}
            </div>

            <nav style={{ flex: 1 }}>
                {NAV.map(({ name, label, icon: Icon }) => {
                    const active = current === name || current?.startsWith(name.replace('.index', '.'));
                    return (
                        <Link key={name} href={route(name)} onClick={onClose}
                            className="nav-item"
                            style={{
                                display: 'flex', alignItems: 'center', gap: '9px',
                                padding: '9px 10px', borderRadius: '9px', marginBottom: '2px',
                                fontSize: '13px', textDecoration: 'none',
                                color: active ? 'var(--c-nav-active-text)' : 'var(--c-nav-text)',
                                background: active ? 'var(--c-nav-active)' : 'transparent',
                                border: active ? '1px solid var(--c-nav-active-border)' : '1px solid transparent',
                            }}
                        >
                            <Icon size={16} strokeWidth={1.75} />
                            {label}
                        </Link>
                    );
                })}
            </nav>

            {user && (
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '12px 6px 0', borderTop: '1px solid var(--c-sidebar-border)', marginTop: 'auto',
                }}>
                    <div style={{
                        width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                        background: 'var(--c-accent-soft)', border: '1px solid var(--c-accent-border)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '11px', fontWeight: 600, color: 'var(--c-accent-bright)',
                    }}>
                        {user.name?.[0]?.toUpperCase()}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '12px', fontWeight: 500, color: 'var(--c-text-1)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {user.name}
                        </p>
                        <p style={{ fontSize: '10px', color: 'var(--c-text-3)', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {user.email}
                        </p>
                    </div>
                    <Link href={route('logout')} method="post" as="button" style={{
                        background: 'none', border: 'none', cursor: 'pointer',
                        color: 'var(--c-text-3)', padding: '4px', display: 'flex',
                        transition: 'color 0.15s',
                    }}>
                        <LogOut size={15} />
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function AppLayout({ title, action, children }) {
    const { props } = usePage();
    const user = props.auth?.user;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const { isDark, toggle } = useTheme();

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 40);
        return () => clearTimeout(t);
    }, []);

    const sidebarStyle = {
        width: '220px', flexShrink: 0,
        borderRight: '1px solid var(--c-sidebar-border)',
        background: 'var(--c-sidebar)',
        backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
        padding: '20px 12px',
        position: 'fixed', top: 0, left: 0, bottom: 0, zIndex: 40,
        display: 'flex', flexDirection: 'column',
        transition: 'background 0.3s ease',
    };

    return (
        <div style={{ minHeight: '100vh', fontFamily: "'Inter', sans-serif", color: 'var(--c-text-1)' }}>
            <Head title={`${title} — Keuangan Pribadi`} />

            <div style={{ display: 'flex', minHeight: '100vh' }}>
                {/* Sidebar desktop */}
                <aside style={sidebarStyle} className="sidebar-desktop">
                    <SidebarContent user={user} />
                </aside>

                {/* Sidebar mobile overlay */}
                {mobileOpen && (
                    <div style={{ position: 'fixed', inset: 0, zIndex: 50 }}>
                        <div
                            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
                            onClick={() => setMobileOpen(false)}
                        />
                        <aside style={{ ...sidebarStyle, display: 'flex', animation: 'slideIn 0.22s ease' }}>
                            <SidebarContent user={user} onClose={() => setMobileOpen(false)} />
                        </aside>
                    </div>
                )}

                {/* Main */}
                <div className="main-wrap" style={{ marginLeft: '220px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                    {/* Topbar */}
                    <header style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '13px 24px',
                        borderBottom: '1px solid var(--c-topbar-border)',
                        background: 'var(--c-topbar)',
                        backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)',
                        position: 'sticky', top: 0, zIndex: 30,
                        transition: 'background 0.3s ease',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <button onClick={() => setMobileOpen(true)} style={{
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: 'var(--c-text-2)', display: 'flex', padding: '4px',
                            }}>
                                <Menu size={20} />
                            </button>
                            <h1 style={{ fontSize: '16px', fontWeight: 600, color: 'var(--c-text-1)', margin: 0 }}>
                                {title}
                            </h1>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {/* Theme toggle */}
                            <button onClick={toggle} title={isDark ? 'Mode Terang' : 'Mode Gelap'}
                                className="btn-primary"
                                style={{
                                    width: '34px', height: '34px', borderRadius: '9px',
                                    background: 'var(--c-btn-cancel-bg)',
                                    border: '1px solid var(--c-btn-cancel-border)',
                                    color: 'var(--c-text-2)', cursor: 'pointer',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                }}>
                                {isDark ? <Sun size={15} /> : <Moon size={15} />}
                            </button>

                            {action && (
                                <Link href={action.href}
                                    className="btn-primary"
                                    style={{
                                        display: 'flex', alignItems: 'center', gap: '6px',
                                        background: 'linear-gradient(135deg, #0D9488, #0A7A70)',
                                        color: 'white', borderRadius: '9px',
                                        padding: '8px 14px', fontSize: '13px', fontWeight: 500,
                                        textDecoration: 'none', boxShadow: 'var(--c-shadow-btn)',
                                    }}>
                                    <Plus size={15} /> {action.label}
                                </Link>
                            )}
                        </div>
                    </header>

                    {/* Content */}
                    <main style={{
                        padding: '24px', flex: 1,
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(10px)',
                        transition: 'opacity 0.3s ease, transform 0.3s ease',
                    }}>
                        {children}
                    </main>
                </div>
            </div>
        </div>
    );
}