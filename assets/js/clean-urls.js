/* Artivo clean URLs: GitHub Pages serves page.html at /page. */
(function () {
  try {
    var current = window.location.pathname;
    var next = current;
    if (/\/index\.html$/i.test(current)) {
      next = current.replace(/index\.html$/i, '') || '/';
    } else if (/\.html$/i.test(current)) {
      next = current.replace(/\.html$/i, '');
    }
    if (!next) next = '/';
    if (next !== current) {
      window.history.replaceState(window.history.state, '', next + window.location.search + window.location.hash);
    }
    var canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = window.location.origin + window.location.pathname + window.location.search;
  } catch (error) {
    // Keep the page usable even if address-bar normalization is unavailable.
  }
})();