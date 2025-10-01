(function () {
  const root = document.body;
  const toggleBtn = document.getElementById('toggleThemeBtn');

  function setTheme(mode) {
    // Only one mode in this deliverable (ocean professional), but keep structure for future dark/light
    root.setAttribute('data-theme', mode);
    try {
      localStorage.setItem('theme-mode', mode);
    } catch (_) {}
  }

  function initTheme() {
    let stored;
    try {
      stored = localStorage.getItem('theme-mode');
    } catch (_) {
      stored = null;
    }
    const mode = stored || 'ocean-professional';
    setTheme(mode);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', 'false');
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      // Example toggling between two named modes if expanded later
      const current = root.getAttribute('data-theme') || 'ocean-professional';
      const next = current === 'ocean-professional' ? 'ocean-professional' : 'ocean-professional';
      // For now, same theme; update aria for demo behavior
      const pressed = toggleBtn.getAttribute('aria-pressed') === 'true';
      toggleBtn.setAttribute('aria-pressed', String(!pressed));
      setTheme(next);
    });
  }

  document.addEventListener('DOMContentLoaded', initTheme, { once: true });

  // Accessibility: Focus outline only when keyboard navigating
  function handleFirstTab(e) {
    if (e.key === 'Tab') {
      document.body.classList.add('user-is-tabbing');
      window.removeEventListener('keydown', handleFirstTab);
      window.addEventListener('mousedown', handleMouseDownOnce);
    }
  }
  function handleMouseDownOnce() {
    document.body.classList.remove('user-is-tabbing');
    window.removeEventListener('mousedown', handleMouseDownOnce);
    window.addEventListener('keydown', handleFirstTab);
  }
  window.addEventListener('keydown', handleFirstTab);
})();
