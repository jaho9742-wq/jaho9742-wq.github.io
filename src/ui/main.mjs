import { page, readRoute, route, enterCase, enlarge, parentState } from '../domain/deckState.mjs';
import { $, initDeck } from './deck.mjs';
import { initReader } from './caseReader.mjs';
import { initLightbox } from './lightbox.mjs';

let current, closing = false, pendingDeck = false, workflowStep = 0;
const fallback = [];
const deck = initDeck(n => navigate(page(n, workflowStep)), (slug, id) => {
  navigate(enterCase(slug, current.page, id, $('#pages').scrollTop, current.step));
}, step => {
  workflowStep = step;
  current = page(3, step);
  if (!pendingDeck) {
    try {
      history.replaceState(current, '', route(current));
    } catch {
      // The case entry also carries the selection if this write is denied.
    }
  }
});
const reader = initReader(back, (...args) => navigate(enlarge(current, ...args)));
const lightbox = initLightbox(back);

function render(state) {
  const origin = current;
  current = state;
  closing = false;
  $('#drawer').close();
  if (state.layer !== 'lightbox') lightbox(null);
  $('#deck').hidden = state.layer !== 'deck';
  $('#reader').hidden = state.layer === 'deck';
  reader(state, origin);
  if (state.layer === 'deck') {
    if (state.page === 3) {
      workflowStep = origin?.returnPage === 3 ? origin.returnStep ?? state.step : state.step;
      current = page(3, workflowStep);
    }
    deck(state.page, origin, workflowStep);
  } else if (state.layer === 'lightbox') lightbox(state.photo);
}

function navigate(state, replace = false) {
  if (closing || (!replace && state.layer === 'deck' && current?.page === state.page)) return;
  try {
    if (fallback.length) fallback.push(current);
    else if (replace) history.replaceState(state, '', route(state));
    else {
      // Never stack a case on a stale page. Retry the missing entry first.
      if (pendingDeck && state.layer === 'case') {
        history.pushState(current, '', route(current));
        pendingDeck = false;
      }
      history.pushState(state, '', route(state));
    }
    if (state.layer === 'deck') pendingDeck = false;
  } catch {
    // Restricted webviews can deny writes. Keep navigation usable in memory.
    if (state.layer === 'deck') pendingDeck = true;
    else if (!replace) fallback.push(current);
  }
  render(state);
}

function back() {
  if (closing || current.layer === 'deck') return;
  if (fallback.length) {
    render(fallback.pop());
  } else if (current.layer === 'lightbox' || current.stacked) {
    closing = true;
    history.back();
  } else navigate(parentState(current), true);
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.repeat && current.layer === 'case') back();
});
history.scrollRestoration = 'manual';
window.addEventListener('popstate', event => {
  fallback.length = 0;
  pendingDeck = false;
  render(readRoute(location.hash, event.state));
});
navigate(readRoute(location.hash, history.state), true);
