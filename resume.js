(() => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const applyTheme = (theme) => {
    root.dataset.theme = theme;
    themeBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
    );
    themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  };
  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  themeBtn.addEventListener('click', () =>
    applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'),
  );
  // Esc also takes you back to the home page
  document.addEventListener(
    'keydown',
    (e) => e.key === 'Escape' && document.querySelector('.back').click(),
  );
})();
