export const themeKey = 'maxim-portfolio-theme';
export const themeScript = `try {
  var theme = localStorage.getItem('${themeKey}');
  if (theme === 'light' || theme === 'dark') document.documentElement.dataset.theme = theme;
} catch {}`;
