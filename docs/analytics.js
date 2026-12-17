(() => {
  'use strict';
  const button = document.getElementById('download-windows');
  if (!button) return;
  button.addEventListener('click', () => {
    if (typeof window.umami?.track === 'function') {
      window.umami.track('download_click');
    }
  });
})();
