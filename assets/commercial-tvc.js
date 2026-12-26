(() => {
  function init() {
    const section = document.querySelector('#commercial-tvc');
    if (!section) return false;
    const buttons = Array.from(section.querySelectorAll('[data-tvc-video]'));
    const player = section.querySelector('video');
    const toggle = section.querySelector('[data-tvc-toggle]');
    const project = section.querySelector('a[data-tvc-project]');
    const note = document.createElement('span');
    note.className = 'commercial-tvc__note';
    note.textContent = buttons[0].dataset.tvcTitle;
    player.after(note);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    let rotating = !motion.matches;
    let visible = false;
    let selected = 0;

    const play = () => player.play().catch(() => {});
    const sync = () => {
      toggle.textContent = rotating ? '暂停轮播' : '继续轮播';
      if (!visible || document.hidden) player.pause();
      else if (rotating) play();
    };

    function select(index) {
      if (index !== selected) {
        buttons[selected].removeAttribute('aria-current');
        selected = index;
        const button = buttons[index];
        button.setAttribute('aria-current', 'true');
        player.poster = button.dataset.tvcPoster;
        player.src = button.dataset.tvcVideo;
        player.setAttribute('aria-label', button.dataset.tvcTitle);
        note.textContent = button.dataset.tvcTitle;
        project.href = button.dataset.tvcProject;
        project.setAttribute('aria-label', '查看项目详情 · ' + button.dataset.tvcTitle);
      }
      play();
    }

    buttons.forEach((button, index) => button.addEventListener('click', () => {
      if (!visible) player.scrollIntoView({ block: 'center', behavior: 'instant' });
      select(index);
    }));
    player.addEventListener('ended', () => {
      if (rotating && visible && !document.hidden) select((selected + 1) % buttons.length);
    });
    toggle.addEventListener('click', () => {
      rotating = !rotating;
      if (!rotating) player.pause();
      sync();
    });
    motion.addEventListener('change', event => {
      rotating = !event.matches;
      if (!rotating) player.pause();
      sync();
    });
    document.addEventListener('visibilitychange', sync);
    new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .25;
      sync();
    }, { threshold: .25 }).observe(player);
    sync();
    return true;
  }

  if (!init()) {
    const observer = new MutationObserver(() => {
      if (init()) observer.disconnect();
    });
    observer.observe(document.getElementById('root'), { childList: true, subtree: true });
  }
})();
