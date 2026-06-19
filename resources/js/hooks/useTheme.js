import { useState, useEffect } from 'react';

export default function useTheme() {
    const [isDark, setIsDark] = useState(
        () => typeof window !== 'undefined'
            ? localStorage.getItem('kp-theme') !== 'light'
            : true
    );

    useEffect(() => {
        document.documentElement.classList.toggle('dark', isDark);
        localStorage.setItem('kp-theme', isDark ? 'dark' : 'light');
    }, [isDark]);

    return { isDark, toggle: () => setIsDark(d => !d) };
}