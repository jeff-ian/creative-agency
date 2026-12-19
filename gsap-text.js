// gsap-text.js
gsap.registerPlugin(SplitText);

function animateByClass(className = "gsap-text") {
  const els = Array.from(document.querySelectorAll(`.${className}`));
  if (!els.length) return;

  const splits = els.map((el) =>
    SplitText.create(el, { type: "words", mask: "words", aria: "auto" })
  );

  return gsap.from(
    splits.flatMap((s) => s.words),
    {
      yPercent: 110,
      duration: 0.4,
      ease: "power3.out",
      stagger: 0.025,
      onComplete: () => splits.forEach((s) => s.revert()),
    }
  );
}

window.addEventListener("DOMContentLoaded", () => animateByClass("gsap-text"));