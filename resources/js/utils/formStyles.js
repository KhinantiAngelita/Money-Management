export const IS = { // Input Style
    width: '100%', background: 'var(--c-input)',
    border: '1px solid var(--c-input-border)', borderRadius: '8px',
    padding: '10px 12px', fontSize: '13px', color: 'var(--c-text-1)', outline: 'none',
};
export const labelStyle = {
    display: 'block', fontSize: '11px', color: 'var(--c-text-2)',
    marginBottom: '6px', letterSpacing: '0.3px',
};
export const fieldWrap = { marginBottom: '14px' };
export const errStyle = { fontSize: '11px', color: 'var(--c-expense)', marginTop: '4px' };

export const btnPrimary = (disabled) => ({
    flex: 2, color: 'white', border: 'none', borderRadius: '9px',
    padding: '10px', fontSize: '13px', fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    background: disabled ? 'rgba(13,148,136,0.35)' : 'linear-gradient(135deg, #0D9488, #0A7A70)',
    boxShadow: disabled ? 'none' : 'var(--c-shadow-btn)',
});
export const btnCancel = {
    flex: 1, background: 'var(--c-btn-cancel-bg)',
    border: '1px solid var(--c-btn-cancel-border)',
    color: 'var(--c-btn-cancel-text)', borderRadius: '9px',
    padding: '10px', fontSize: '13px', cursor: 'pointer',
};
export const btnRow = { display: 'flex', gap: '10px', marginTop: '20px' };

export const optBg = { background: 'var(--c-opt)' };