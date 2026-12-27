const scribbleSVG = `
  <svg
    class="header-scribble"
    viewBox="0 0 168 6"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M2 3.05225H2.1L6.37931 3.54182C9.23219 3.8682 11.3771 3.92637 12.8141 3.71635L14.9695 3.40131L17.125 3.08627C18.562 2.87624 20.0016 2.87335 21.4439 3.07759L23.6074 3.38395L25.7709 3.69031C27.2132 3.89455 28.6539 3.83094 30.0929 3.49948L32.2514 3.00229L34.41 2.5051C35.849 2.17364 37.288 2.17535 38.7272 2.51023L40.8859 3.01256L43.0447 3.51488C44.4838 3.84977 45.9238 3.83707 47.3644 3.47679L49.5254 2.93638L51.6865 2.39597C53.1271 2.03569 54.5673 1.9232 56.007 2.0585L58.1666 2.26144L60.3262 2.46438C61.7659 2.59968 63.2055 2.78437 64.645 3.01846L66.8042 3.36959L68.9634 3.72071C70.4028 3.9548 71.8424 3.94024 73.282 3.67704L75.4414 3.28224L77.6009 2.88744C79.0405 2.62424 80.4802 2.44446 81.9202 2.34808L84.08 2.20351L86.2399 2.05894C87.6798 1.96256 89.1196 1.98458 90.5593 2.125L92.7187 2.33563L94.8782 2.54626C96.3178 2.68668 97.7574 2.86932 99.1968 3.09417L101.356 3.43145L103.515 3.76873C104.955 3.99359 106.394 4.01673 107.834 3.83816L109.993 3.57031L112.153 3.30246C113.592 3.12389 115.032 3.11485 116.473 3.27533L118.634 3.51604L120.795 3.75676C122.235 3.91723 123.675 3.83215 125.115 3.5015L127.274 3.00552L129.433 2.50955C130.873 2.1789 132.312 2.01314 133.751 2.01228L135.909 2.01098L138.067 2.00968C139.506 2.00881 140.946 2.04692 142.388 2.124L144.552 2.23962L146.715 2.35523C148.157 2.43231 149.596 2.49522 151.034 2.54395L153.19 2.61705L155.346 2.69015C156.783 2.73888 158.21 2.81008 159.627 2.90377L161.752 3.04429L163.878 3.18481C165.295 3.27849 166.003 3.30258 166.003 3.25706V3.18879L165.903 3.05225H166.003"
      pathLength="1"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
    />
  </svg>
`;

const normalizePath = (pathname) => {
  let clean = pathname.replace(/\\/g, '/').replace(/\/+$/, '');
  if (clean === '' || clean === '/') return '/index.html';
  if (!clean.endsWith('.html')) clean += '/index.html';
  return clean.toLowerCase();
};

const isCurrentPageLink = (target) => {
  const link = target.matches('a[href]') ? target : target.closest('a[href]');
  if (!link) return false;

  const rawHref = link.getAttribute('href');
  if (!rawHref || rawHref.startsWith('#') || rawHref.startsWith('mailto:')) return false;

  try {
    const linkUrl = new URL(rawHref, window.location.href);
    return (
      linkUrl.origin === window.location.origin &&
      normalizePath(linkUrl.pathname) === normalizePath(window.location.pathname)
    );
  } catch {
    return false;
  }
};

const ensureScribble = (target) => {
  if (target.querySelector('.header-scribble')) return false;
  target.insertAdjacentHTML('beforeend', scribbleSVG);
  target.getBoundingClientRect();
  return true;
};

const activateScribble = (target) => {
  const inserted = ensureScribble(target);
  if (inserted) {
    requestAnimationFrame(() => requestAnimationFrame(() => target.classList.add('is-hovered')));
  } else {
    target.classList.add('is-hovered');
  }
};

document.querySelectorAll('[data-scribble]').forEach((target) => {
  const trigger = target.closest('a') || target;
  const isContactLink = target.classList.contains('contact-button');
  const isActive = target.classList.contains('is-active') || isCurrentPageLink(target);

  if (isActive) {
    target.classList.add('is-active');
    target.setAttribute('aria-current', 'page');
    activateScribble(target);
  }

  if (isContactLink) return;

  const showScribble = () => activateScribble(target);
  const hideScribble = () => {
    if (target.classList.contains('is-active')) return;
    target.classList.remove('is-hovered');
  };

  trigger.addEventListener('mouseenter', showScribble);
  trigger.addEventListener('focus', showScribble);
  trigger.addEventListener('mouseleave', hideScribble);
  trigger.addEventListener('blur', hideScribble);
});