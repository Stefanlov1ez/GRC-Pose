(() => {
  const qs = (selector, scope = document) => scope.querySelector(selector);
  const qsa = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // The 3D bundle is intentionally loaded only after an explicit click.
  const cover = qs('#inspector-cover');
  const activateInspector = () => {
    if (!cover || cover.dataset.loaded) return;
    cover.dataset.loaded = 'true';
    const iframe = document.createElement('iframe');
    iframe.className = 'viewer-iframe';
    iframe.title = 'Interactive GRC-Pose 3D alignment inspector';
    iframe.src = 'interactive-3d/web/index.html';
    cover.replaceWith(iframe);
  };
  qs('#load-inspector')?.addEventListener('click', activateInspector);
  cover?.addEventListener('click', (event) => {
    if (event.target === cover || event.target.closest('.cover-overlay')) activateInspector();
  });

  const theaterVideo = qs('#theater-video');
  const theaterTitle = qs('#theater-title');
  const theaterLabels = {
    '01_hot3d_whiteboard_marker.mp4': 'HOT3D · Egocentric sequence 01',
    '02_hot3d_plate_bamboo.mp4': 'HOT3D · Egocentric sequence 02',
    '03_ycb_sugar_box.mp4': 'YCBInEOAT · Sugar box',
    '04_ycb_bleach.mp4': 'YCBInEOAT · Bleach',
  };
  qsa('.theater-tab').forEach((tab) => tab.addEventListener('click', () => {
    qsa('.theater-tab').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-selected', 'false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
    const file = tab.dataset.video;
    theaterVideo.pause();
    theaterVideo.poster = `assets/posters/${tab.dataset.poster}`;
    theaterVideo.innerHTML = `<source src="assets/videos/${file}" type="video/mp4">`;
    theaterVideo.load();
    theaterTitle.textContent = theaterLabels[file] || 'Selected tracking comparison';
    qs('#download-comparison').href = `assets/videos/${file}`;
  }));

  const selfVideo = qs('#self-video');
  qsa('.sample-tab').forEach((tab) => tab.addEventListener('click', () => {
    qsa('.sample-tab').forEach((item) => {
      item.classList.toggle('is-active', item === tab);
      item.setAttribute('aria-selected', String(item === tab));
    });
    selfVideo.pause();
    selfVideo.poster = `assets/posters/${tab.dataset.poster}`;
    selfVideo.querySelector('source').src = `assets/videos/${tab.dataset.video}`;
    selfVideo.load();
    qs('#self-title').textContent = tab.dataset.title;
    qs('#self-range').textContent = tab.dataset.range;
    qs('#download-self').href = `assets/videos/${tab.dataset.video}`;
  }));

  // Explicit speeds work across browsers; source frames retain their native timing.
  qsa('button[data-player][data-rate]').forEach((button) => {
    button.addEventListener('click', () => {
      const player = document.getElementById(button.dataset.player);
      player.defaultPlaybackRate = Number(button.dataset.rate);
      player.playbackRate = Number(button.dataset.rate);
      qsa(`button[data-player="${button.dataset.player}"]`).forEach((item) => {
        item.classList.toggle('is-active', item === button);
        item.setAttribute('aria-pressed', String(item === button));
      });
    });
  });

  // Tab groups support keyboard navigation in addition to pointer selection.
  qsa('[role="tablist"]').forEach((group) => {
    const tabs = qsa('[role="tab"]', group);
    tabs.forEach((tab, index) => tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); tabs[next].focus(); tabs[next].click(); }
    }));
  });

  // Never run multiple demonstration clips at once.
  const videos = qsa('video');
  videos.forEach((video) => video.addEventListener('play', () => {
    videos.forEach((other) => { if (other !== video) other.pause(); });
  }));

  const methodPanels = { matcher: qs('#method-matcher'), solver: qs('#method-solver'), memory: qs('#method-memory') };
  qsa('.method-tab').forEach((tab) => tab.addEventListener('click', () => {
    qsa('.method-tab').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-selected', 'false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
    Object.values(methodPanels).forEach((panel) => panel?.classList.add('is-hidden'));
    methodPanels[tab.dataset.method]?.classList.remove('is-hidden');
  }));

  const resultPanels = { hot3d: qs('#result-hot3d'), objects: qs('#result-objects'), runtime: qs('#result-runtime') };
  qsa('.result-tab').forEach((tab) => tab.addEventListener('click', () => {
    qsa('.result-tab').forEach((item) => { item.classList.remove('is-active'); item.setAttribute('aria-selected', 'false'); });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected', 'true');
    Object.values(resultPanels).forEach((panel) => panel?.classList.add('is-hidden'));
    resultPanels[tab.dataset.result]?.classList.remove('is-hidden');
  }));

  const citation = `@inproceedings{liu2027grcpose,\n  title = {GRC-Pose: Generation-Reconstruction Correspondence for Prior-Free 6D Object Pose Tracking},\n  year = {2027}\n}`;
  qs('#copy-citation')?.addEventListener('click', async (event) => {
    const button = event.currentTarget;
    try { await navigator.clipboard.writeText(citation); button.textContent = 'Copied'; } catch { button.textContent = 'Select BibTeX'; }
    window.setTimeout(() => { button.textContent = 'Copy BibTeX'; }, 1800);
  });
})();
