/* Artivo clean URLs: static folder index files are the actual route targets. */
(function () {
  try {
    var current = window.location.pathname;
    var next = current;
    var lower = next.toLowerCase();

    // Keep legacy .html links working while displaying the clean path.
    if (lower.endsWith('/index.html')) {
      next = next.slice(0, -'index.html'.length);
    } else if (lower.endsWith('.html')) {
      next = next.slice(0, -'.html'.length);
    }

    // GitHub Pages resolves a folder URL to its index.html, commonly adding a slash.
    // Remove that trailing slash in the address bar after the page has loaded.
    while (next.length > 1 && next.endsWith('/')) {
      next = next.slice(0, -1);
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
    // The page remains usable if address-bar normalization is unavailable.
  }
})();