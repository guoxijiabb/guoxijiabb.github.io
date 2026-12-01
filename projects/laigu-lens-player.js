const player = document.querySelector('.lens-player');
const screen = player.querySelector('.phone-preview__screen');
const slider = player.querySelector('.lens-player__slider');
const toggle = player.querySelector('.lens-player__toggle');
const toggleIcon = toggle.querySelector('span');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const scrollSpeed = 64;
const startPause = 900;
const endPause = 1800;
const visibleRatio = 0.25;
let playing = !reducedMotion.matches;
let inView = false;
let animationFrame = 0;
let previousTime;
let holdUntil = 0;
let position = 0;

function scrollLimit() {
  return screen.scrollHeight - screen.clientHeight;
}

function showPosition(nextPosition, limit) {
  position = Math.min(nextPosition, limit);
  screen.scrollTop = position;
  slider.value = limit > 0 ? Math.round(position / limit * 100) : 0;
}

function animate(time) {
  const limit = scrollLimit();
  if (previousTime !== undefined && limit > 0 && time >= holdUntil) {
    if (position >= limit) {
      showPosition(0, limit);
      holdUntil = time + startPause;
    } else {
      const elapsed = Math.min(time - previousTime, 60);
      showPosition(position + scrollSpeed * elapsed / 1000, limit);
      if (position === limit) holdUntil = time + endPause;
    }
  }
  previousTime = time;
  animationFrame = requestAnimationFrame(animate);
}

function syncPlayback() {
  if (!playing || !inView || document.hidden) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    previousTime = undefined;
  } else if (!animationFrame) {
    holdUntil = performance.now() + startPause;
    animationFrame = requestAnimationFrame(animate);
  }
}

function setPlaying(nextPlaying) {
  playing = nextPlaying;
  const label = playing ? '暂停预览' : '播放预览';
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
  toggleIcon.textContent = playing ? 'Ⅱ' : '▶';
  syncPlayback();
}

slider.addEventListener('pointerdown', () => setPlaying(false));
slider.addEventListener('input', () => {
  const limit = scrollLimit();
  setPlaying(false);
  showPosition(slider.valueAsNumber / 100 * limit, limit);
});
toggle.addEventListener('click', () => setPlaying(!playing));
document.addEventListener('visibilitychange', syncPlayback);
reducedMotion.addEventListener('change', event => {
  if (event.matches) setPlaying(false);
});

new ResizeObserver(() => showPosition(position, scrollLimit())).observe(screen);
new IntersectionObserver(([entry]) => {
  inView = entry.intersectionRatio >= visibleRatio;
  syncPlayback();
}, { threshold: visibleRatio }).observe(screen);

setPlaying(playing);
