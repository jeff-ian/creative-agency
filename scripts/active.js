(() => {
  const LINK_SELECTORS = [
    '.header-center-link',
    '.contact-button',
    '.phone-menu-link',
    '.footer .link-card a[href]:not([href^="#"]):not([href^="mailto:"])'
  ].join(', ');

  const normalizePath = (pathname) => {
    let clean = pathname.replace(/\\/g, '/').replace(/\/+$/, '');
    if (clean === '' || clean === '/') return '/index.html';
    if (!clean.endsWith('.html')) clean += '/index.html';
    return clean.toLowerCase();
  };

  const currentPath = normalizePath(window.location.pathname);
  const links = document.querySelectorAll(LINK_SELECTORS);

  links.forEach((link) => {
    const rawHref = link.getAttribute('href');
    if (!rawHref) return;

    let linkUrl;
    try {
      linkUrl = new URL(rawHref, window.location.href);
    } catch {
      return;
    }

    if (linkUrl.origin !== window.location.origin) return;

    const isActive = normalizePath(linkUrl.pathname) === currentPath;
    link.classList.toggle('is-active', isActive);

    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  window.dispatchEvent(new CustomEvent('nav:active-updated'));
  if (typeof window.syncScribbleActive === 'function') {
    window.syncScribbleActive();
  }
})();