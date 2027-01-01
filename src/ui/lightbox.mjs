import { photos } from '../data/siteData.mjs';
import { $ } from './deck.mjs';

export function initLightbox(back) {
  const box = $('#lightbox');
  const canvas = $('#canvas');
  const image = $('#canvas img');
  let scale, x, y, drag;

  function transform() {
    const limit = (distance, size) => {
      const max = size * (scale - 1) / 2;
      return Math.max(-max, Math.min(max, distance));
    };
    x = limit(x, image.clientWidth);
    y = limit(y, image.clientHeight);
    image.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';
    $('#reset').textContent = Math.round(scale * 100) + '%';
  }
  function zoom(delta) {
    scale = Math.max(1, Math.min(6, scale + delta));
    if (scale === 1) x = y = 0;
    transform();
  }
  $('#in').onclick = () => zoom(.5);
  $('#out').onclick = () => zoom(-.5);
  $('#reset').onclick = () => zoom(-6);
  canvas.onwheel = event => {
    if (event.ctrlKey || !event.deltaY) return;
    event.preventDefault();
    zoom(-Math.sign(event.deltaY) * .25);
  };
  canvas.onpointerdown = event => {
    if (!event.isPrimary || scale === 1) return;
    canvas.setPointerCapture(event.pointerId);
    drag = [event.clientX - x, event.clientY - y];
  };
  canvas.onpointermove = event => {
    if (!drag || !canvas.hasPointerCapture(event.pointerId)) return;
    x = event.clientX - drag[0];
    y = event.clientY - drag[1];
    transform();
  };
  canvas.onlostpointercapture = () => drag = null;
  box.onkeydown = event => {
    const step = { ArrowUp: [0, 48], ArrowDown: [0, -48], ArrowLeft: [48, 0], ArrowRight: [-48, 0] }[event.key];
    if (!step || scale === 1) return;
    event.preventDefault();
    x += step[0];
    y += step[1];
    transform();
  };
  box.oncancel = event => {
    event.preventDefault();
    back();
  };
  box.onclick = event => {
    if (event.target === box || event.target.closest('.close')) back();
  };
  return key => {
    if (!key) {
      if (box.open) box.close();
      image.removeAttribute('src');
      $('#reader').classList.remove('locked');
      return;
    }
    const [file, caption] = photos[key];
    $('#reader').classList.add('locked');
    $('#photo-title').textContent = image.alt = caption;
    image.src = './assets/' + file;
    if (!box.open) box.showModal();
    scale = 1;
    zoom(0);
  };
}
