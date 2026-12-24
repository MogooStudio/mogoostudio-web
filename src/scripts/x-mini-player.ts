const page = document.querySelector<HTMLElement>('.xmp')!;
const demo = page.querySelector<HTMLElement>('.demo')!;
const stage = demo.querySelector<HTMLElement>('.stage')!;
const videos = [...demo.querySelectorAll('video')];
const toggle = demo.querySelector<HTMLButtonElement>('.toggle')!;
const position = demo.querySelector<HTMLInputElement>('input')!;
const time = demo.querySelector<HTMLElement>('.time')!;
const full = demo.querySelector<HTMLButtonElement>('.fullscreen')!;
const primary = page.querySelector<HTMLButtonElement>('.primary')!;
const pipButton = demo.querySelector<HTMLButtonElement>('.open-pip')!;
const message = page.querySelector<HTMLElement>('.message')!;
let active = videos[0];

function buttonState(button: HTMLButtonElement, icon: string, label: string) {
  button.title = label;
  button.setAttribute('aria-label', label);
  button.querySelector('use')!.setAttribute('href', '#' + icon);
}

function syncPosition() {
  const duration = active.duration;
  if (!Number.isFinite(duration)) return;
  const clock = (n: number) => '0:' + String(Math.floor(n)).padStart(2, '0');
  const label = clock(active.currentTime) + ' / ' + clock(duration);
  position.max = String(duration);
  position.value = String(active.currentTime);
  position.style.setProperty('--progress', 100 * active.currentTime / duration + '%');
  position.setAttribute('aria-valuetext', label);
  if (time.textContent !== label) time.textContent = label;
}

function syncControls() {
  if (active.paused) buttonState(toggle, 'play', toggle.dataset.play!);
  else buttonState(toggle, 'pause', toggle.dataset.pause!);
  const open = document.pictureInPictureElement === active;
  const label = open ? primary.dataset.leave! : primary.dataset.enter!;
  buttonState(pipButton, open ? 'cross' : 'pip', label);
  buttonState(primary, open ? 'cross' : 'pip', label);
  primary.querySelector('span')!.textContent = label;
  syncPosition();
}

function play(video: HTMLVideoElement) {
  video.play().catch(error => {
    if (video === active && error.name !== 'AbortError' && error.name !== 'NotAllowedError') {
      message.textContent = demo.dataset.error!;
    }
    syncControls();
  });
}

function togglePlay() {
  message.textContent = '';
  if (active.paused) play(active);
  else active.pause();
}

async function pictureInPicture() {
  message.textContent = '';
  const video = active;
  try {
    if (document.pictureInPictureElement === video) {
      await document.exitPictureInPicture();
    } else {
      if (!document.pictureInPictureEnabled) throw new Error('Unavailable');
      play(video);
      await video.requestPictureInPicture();
    }
  } catch {
    if (video === active) message.textContent = demo.dataset.fallback!;
  }
  syncControls();
}

function swap() {
  const wasOpen = document.pictureInPictureElement === active;
  const paused = active.paused;
  active.pause();
  active = videos.find(video => video !== active)!;
  for (const video of videos) {
    video.parentElement!.classList.toggle('mini', video !== active);
  }
  demo.classList.toggle('portrait', active === videos[1]);
  demo.classList.remove('single');
  pipButton.classList.remove('avoid');
  message.textContent = '';
  if (wasOpen) void pictureInPicture();
  else if (!paused) play(active);
  syncControls();
}

// Some video helpers place their own control above the top right of a video on hover.
// Keep our button stationary once the pointer reaches it.
function avoidOverlay() {
  if (pipButton.matches(':hover, :focus-visible') || pipButton.classList.contains('avoid')) return;
  const box = pipButton.getBoundingClientRect();
  const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
  if (hit && !stage.contains(hit)) pipButton.classList.add('avoid');
}

for (const video of videos) {
  video.controls = false;
  video.addEventListener('pointerenter', () => {
    if (video !== active || !pipButton.classList.contains('corner')) return;
    requestAnimationFrame(avoidOverlay);
    setTimeout(avoidOverlay, 350);
  });
  video.addEventListener('click', () => video === active ? togglePlay() : swap());
  for (const event of ['play', 'pause', 'loadedmetadata', 'enterpictureinpicture', 'leavepictureinpicture']) {
    video.addEventListener(event, syncControls);
  }
  video.addEventListener('timeupdate', () => { if (video === active) syncPosition(); });
  video.addEventListener('error', () => {
    if (video === active) message.textContent = demo.dataset.error!;
  });
}

for (const button of page.querySelectorAll('.open-pip')) button.addEventListener('click', pictureInPicture);
for (const button of demo.querySelectorAll('.swap')) button.addEventListener('click', swap);
for (const button of demo.querySelectorAll('.hide-mini')) {
  button.addEventListener('click', () => {
    demo.classList.add('single');
    demo.querySelector<HTMLButtonElement>('.switch')!.focus({ preventScroll: true });
  });
}
position.addEventListener('input', () => {
  if (Number.isFinite(active.duration)) active.currentTime = position.valueAsNumber;
  syncPosition();
});
toggle.addEventListener('click', togglePlay);
function syncFullscreen() {
  pipButton.classList.remove('avoid');
  const expanded = document.fullscreenElement === stage || stage.classList.contains('theater');
  buttonState(full, expanded ? 'shrink' : 'expand', expanded ? full.dataset.leave! : full.dataset.enter!);
}

// Embedded browsers can expose the Fullscreen API but decline the request.
function setTheater(enabled: boolean) {
  stage.classList.toggle('theater', enabled);
  document.querySelectorAll<HTMLElement>('body > header, body > footer, .skip-link, .details, .switch, .player-guide')
    .forEach(element => { element.inert = enabled; });
  syncFullscreen();
  full.focus({ preventScroll: true });
}

full.addEventListener('click', async () => {
  if (stage.classList.contains('theater')) return setTheater(false);
  if (document.fullscreenElement === stage) return document.exitFullscreen();
  try {
    await stage.requestFullscreen();
  } catch { setTheater(true); }
});
document.addEventListener('fullscreenchange', syncFullscreen);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && stage.classList.contains('theater')) setTheater(false);
});
page.classList.add('ready');
syncControls();
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) play(active);
