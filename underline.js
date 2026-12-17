const template = document.getElementById('scribble-template');
const scribbleTargets = document.querySelectorAll('[data-scribble]');

scribbleTargets.forEach((target) => {
  // If the target is inside a button (like .team-btn-label), listen on the button
  const trigger = target.closest('button') || target;

  const showScribble = () => {
    if (!target.querySelector('.header-scribble')) {
      const clone = template.content.cloneNode(true);
      target.appendChild(clone);
      // Force a browser reflow so the CSS transition plays from offset 1 -> 0
      target.offsetHeight;
    }
    target.classList.add('is-hovered');
  };

  const hideScribble = () => {
    target.classList.remove('is-hovered');
  };

  trigger.addEventListener('mouseenter', showScribble);
  trigger.addEventListener('focus', showScribble);
  trigger.addEventListener('mouseleave', hideScribble);
  trigger.addEventListener('blur', hideScribble);
});