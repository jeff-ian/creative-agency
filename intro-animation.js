const overlay = document.getElementById("intro-overlay");
const player = document.getElementById("intro-lottie");

let dismissed = false;

function dismissIntro() {
  if (dismissed || !overlay) return;
  dismissed = true;

  overlay.style.pointerEvents = "none";
  overlay.style.opacity = "0";

  setTimeout(() => {
    overlay.remove();
  }, 460);
}

if (player) {
  player.addEventListener("ready", () => {
    const instance = player.dotLottie;
    if (instance) {
      instance.addEventListener("complete", dismissIntro);
    }
  });
}

setTimeout(dismissIntro, 2000);