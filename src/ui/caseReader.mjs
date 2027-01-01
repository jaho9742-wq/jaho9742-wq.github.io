import { photos, stages, teaGallery, spacesGallery } from '../data/siteData.mjs';
import { drawings, boundary, replay } from '../domain/impactState.mjs';
import { $, choices, focus } from './deck.mjs';

function photoButton(key, thumbnail = false) {
  const [file, label] = photos[key];
  const button = document.createElement('button');
  button.type = 'button';
  button.dataset.photo = key;
  button.id = 'open-' + key;
  button.className = thumbnail ? 'plate' : 'quiet';
  button.setAttribute('aria-label', '放大 ' + label);
  if (thumbnail) {
    const image = new Image();
    image.alt = label;
    image.loading = 'lazy';
    image.decoding = 'async';
    image.src = './assets/' + file;
    button.append(image);
  }
  const caption = document.createElement('span');
  caption.textContent = label + ' ↗';
  button.append(caption);
  return button;
}

function gallery(keys) {
  $('.gallery').replaceChildren(...keys.map(key => photoButton(key, true)));
}

function setOverlay(overlay) {
  $('.facade').classList.toggle('overlay', overlay);
  $('.compare button').setAttribute('aria-pressed', overlay);
  $('.facade input').hidden = overlay;
}

function catering(stage) {
  const slider = $('.facade input');
  slider.oninput = () => $('.facade').style.setProperty('--split', slider.value + '%');
  $('.compare button').onclick = () => setOverlay(!slider.hidden);
  return choices($('.stages .choices'), stages.map(([title]) => title), index => {
    gallery(stages[index][1]);
    $('.caption').textContent = stages[index][2];
  }, stage);
}

function teaRoom(stage) {
  gallery(teaGallery);
  for (const key of ['IE-04', 'DR-01', 'DS-04']) $('#review').append(photoButton(key));
  $('#boundary').textContent = boundary;
  for (const key of drawings) {
    if (photos[key]) $('#drawings').append(photoButton(key));
    else {
      const status = document.createElement('span');
      status.textContent = key + ' · 仅状态';
      $('#drawings').append(status);
    }
  }
  return choices($('#story .choices'), replay.map(item => item.title), index => {
    $('#impact').textContent = replay[index].text;
    $('#drawings').classList.toggle('affected', index !== 0);
  }, stage);
}

function selectedStage() {
  const group = $('#story .choices');
  return group ? Array.from(group.children).findIndex(item => item.matches('[aria-pressed=true]')) : 0;
}

export function initReader(back, open) {
  const reader = $('#reader');
  let selectStage;
  $('#back').onclick = back;
  $('#story').onclick = event => {
    const button = event.target.closest('[data-photo]');
    if (!button) return;
    const slider = $('.facade input');
    const facade = slider && { split: slider.value, overlay: slider.hidden, details: $('#story details').open };
    open(button.dataset.photo, button.id, reader.scrollTop, selectedStage(), facade);
  };
  return (state, origin) => {
    if (state.layer === 'deck') {
      selectStage = undefined;
      $('#story').replaceChildren();
      delete reader.dataset.slug;
      return;
    }
    const view = state.layer === 'lightbox' ? state : origin;
    const snapshot = view?.layer === 'lightbox' && view.slug === state.slug ? view : null;
    if (reader.dataset.slug !== state.slug) {
      reader.dataset.slug = state.slug;
      $('#story').replaceChildren($('#' + state.slug).content.cloneNode(true));
      selectStage = undefined;
      if (state.slug === 'catering') selectStage = catering(snapshot?.stage);
      if (state.slug === 'tea-room') selectStage = teaRoom(snapshot?.stage);
      if (state.slug === 'spaces') gallery(spacesGallery);
      reader.scrollTop = 0;
    }
    // Forward navigation can reuse a reader mounted at a different stage.
    if (snapshot) {
      if (snapshot.stage !== selectedStage()) selectStage?.(snapshot.stage);
      if (snapshot.facade && state.slug === 'catering') {
        const slider = $('.facade input');
        slider.value = snapshot.facade.split;
        slider.oninput();
        setOverlay(snapshot.facade.overlay);
        $('#story details').open = snapshot.facade.details;
      }
      reader.scrollTop = snapshot.readerScrollTop;
    }
    if (state.layer === 'case') {
      focus((snapshot && document.getElementById(snapshot.photoFocusId)) || $('#story h2'));
    }
  };
}
