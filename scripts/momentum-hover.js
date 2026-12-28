import gsap from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm";
import InertiaPlugin from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/InertiaPlugin.js/+esm";

gsap.registerPlugin(InertiaPlugin);

/** Caps a single throw in px/s and a spin in degrees/s. */
const MAX_THROW = 1080;
const MAX_SPIN = 60;
/** A pointer that has not moved for this long counts as still. */
const STILL_MS = 100;
/** Minimum viewport width that allows the momentum hover effect. */
const DESKTOP_QUERY = "(min-width: 601px)";

/**
 * Cards the mouse sweeps across get knocked along the pointer's path, spin, then settle back.
 * Returns a function that removes the effect.
 *
 * Options:
 *   items       selector for the still hit areas inside the root
 *   carry       share of pointer velocity the target is thrown with
 *   spin        degrees/s of spin per px/s of pointer speed across the lever arm
 *   resistance  deceleration of the throw; higher settles sooner
 *   touch       let a finger or pen sweep too (scrolling then can't start on the root)
 */
export function momentumHover(
  root,
  { items = "[data-momentum-item]", carry = 0.4, spin = 0.25, resistance = 160, touch = false } = {},
) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const desktopViewport = window.matchMedia(DESKTOP_QUERY).matches;
  if (!root || reducedMotion || !desktopViewport || (!finePointer && !touch)) return () => {};

  const controller = new AbortController();
  const listen = (node, type, handler) =>
    node.addEventListener(type, handler, { signal: controller.signal });
  const accepts = (event) => event.pointerType === "mouse" || touch;

  const previousTouchAction = root.style.touchAction;
  if (touch) root.style.touchAction = "none";

  const hits = Array.from(root.querySelectorAll(items));
  const targets = hits.map((hit) => hit.querySelector("[data-momentum-target]") ?? hit);

  const clampThrow = gsap.utils.clamp(-MAX_THROW, MAX_THROW);
  const clampSpin = gsap.utils.clamp(-MAX_SPIN, MAX_SPIN);
  let last;
  let vx = 0;
  let vy = 0;

  // Track on the document: an item at the root's edge is struck by the same move that enters the root.
  listen(document, "pointermove", (event) => {
    if (!accepts(event)) return;
    if (last) {
      // Several events can land in one frame; floor the interval and blend to steady the reading.
      const dt = Math.max(event.timeStamp - last.t, 8) / 1000;
      vx = (vx + (event.clientX - last.x) / dt) / 2;
      vy = (vy + (event.clientY - last.y) / dt) / 2;
    }
    last = { x: event.clientX, y: event.clientY, t: event.timeStamp };
  });

  // A lifted finger starts its next sweep from rest, not from where it last was.
  if (touch) {
    const lift = (event) => {
      if (event.pointerType !== "mouse") {
        last = undefined;
        vx = vy = 0;
      }
    };
    listen(document, "pointerup", lift);
    listen(document, "pointercancel", lift);
  }

  hits.forEach((hit, i) => {
    const target = targets[i];
    listen(hit, "pointerenter", (event) => {
      if (!accepts(event) || !last || event.timeStamp - last.t > STILL_MS) return;
      const rect = target.getBoundingClientRect();
      const ox = event.clientX - (rect.left + rect.width / 2);
      const oy = event.clientY - (rect.top + rect.height / 2);
      // Torque: a strike off center spins the target; dividing by the lever arm keeps spin tied to speed.
      const torque = (ox * vy - oy * vx) / (Math.hypot(ox, oy) || 1);
      gsap.to(target, {
        inertia: {
          x: { velocity: clampThrow(vx * carry), end: 0 },
          y: { velocity: clampThrow(vy * carry), end: 0 },
          rotation: { velocity: clampSpin(torque * spin), end: 0 },
          resistance,
        },
        overwrite: true,
      });
    });
  });

  return () => {
    controller.abort();
    gsap.killTweensOf(targets);
    gsap.set(targets, { clearProps: "transform" });
    root.style.touchAction = previousTouchAction;
  };
}

function bindResponsiveMomentumHover(root, options) {
  if (!root) return () => {};

  const mediaQuery = window.matchMedia(DESKTOP_QUERY);
  let cleanup = () => {};

  const sync = () => {
    cleanup();
    cleanup = mediaQuery.matches ? momentumHover(root, options) : () => {};
  };

  sync();
  mediaQuery.addEventListener("change", sync);

  return () => {
    mediaQuery.removeEventListener("change", sync);
    cleanup();
  };
}

bindResponsiveMomentumHover(document.querySelector(".team-cont"));
