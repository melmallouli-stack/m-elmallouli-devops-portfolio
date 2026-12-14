const themeStorageKey = 'portfolio-theme';
const themeRoot = document.documentElement;
let savedTheme = null;

try {
    savedTheme = localStorage.getItem(themeStorageKey);
} catch (error) {
    if (!(error instanceof DOMException) || error.name !== 'SecurityError') throw error;
    console.warn('La préférence de thème ne peut pas être lue dans ce navigateur.', error);
}

themeRoot.dataset.theme = savedTheme === 'dark' ? 'dark' : 'light';

document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    const updateThemeToggle = () => {
        const isDark = themeRoot.dataset.theme === 'dark';
        const icon = themeToggle.querySelector('i');

        themeToggle.setAttribute('aria-pressed', String(isDark));
        icon.className = `fas fa-${isDark ? 'sun' : 'moon'}`;
    };

    updateThemeToggle();

    themeToggle.addEventListener('click', () => {
        const nextTheme = themeRoot.dataset.theme === 'dark' ? 'light' : 'dark';
        themeRoot.dataset.theme = nextTheme;
        updateThemeToggle();
        try {
            localStorage.setItem(themeStorageKey, nextTheme);
        } catch (error) {
            if (!(error instanceof DOMException) || !['SecurityError', 'QuotaExceededError'].includes(error.name)) throw error;
            console.warn('La préférence de thème ne peut pas être mémorisée dans ce navigateur.', error);
        }
    });
});
