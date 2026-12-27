gsap.registerPlugin(SplitText, ScrollTrigger);

// === KNOBS (edit these) ===
const KNOBS = {
  triggerAt: "top 88%", // when scroll fires (lower % = earlier, higher % = deeper)
  heroEdge: 0.95,       // viewport fraction treated as already on-screen at load
  travel: 110,          // intensity: how far words travel (%)
  duration: 0.5,       // how long the reveal takes (seconds)
  stagger: 0.001,        // delay between words (seconds)
  ease: "power3.out",   // curve shape
};
// ===========================

function playReveal(el) {
  const split = SplitText.create(el, {
    type: "words",
    mask: "words",
    aria: "auto",
  });

  // Unhide on the exact same tick the words are parked off-screen
  gsap.set(el, { visibility: "visible" });

  gsap.fromTo(
    split.words,
    { yPercent: KNOBS.travel },
    {
      yPercent: 0,
      duration: KNOBS.duration,
      stagger: KNOBS.stagger,
      ease: KNOBS.ease,
      clearProps: "transform",
    }
  );
}

document.fonts.ready.then(() => {
  const els = gsap.utils.toArray(".gsap-text");

  els.forEach((el) => {
    const rect = el.getBoundingClientRect();
    const inHero = rect.top < window.innerHeight * KNOBS.heroEdge && rect.bottom > 0;

    if (inHero) {
      playReveal(el);
      return;
    }

    ScrollTrigger.create({
      trigger: el,
      start: KNOBS.triggerAt,
      once: true,
      onEnter: () => playReveal(el),
    });
  });

  ScrollTrigger.refresh();
});