export const slugs = ['catering', 'tea-room', 'spaces'];
export function page(n, step = 0) {
  const state = { layer: 'deck', page: Math.max(1, Math.min(5, n)) };
  if (state.page === 3) state.step = step;
  return state;
}
export const route = state => state.layer === 'deck' ? '#p/' + state.page : '#case/' + state.slug;

export function readRoute(hash, saved) {
  if (/^#p\/[1-5]$/.test(hash)) {
    const n = Number(hash.at(-1));
    return page(n, saved?.layer === 'deck' && saved.page === n ? saved.step : undefined);
  }
  const slug = hash.slice(6);
  if (!hash.startsWith('#case/') || !slugs.includes(slug)) return page(1);
  if (saved?.slug === slug && ['case', 'lightbox'].includes(saved.layer)) return saved;
  return { layer: 'case', slug, returnPage: 2, stacked: false };
}

export function enterCase(slug, returnPage, returnFocusId, deckScrollTop, returnStep) {
  return { layer: 'case', slug, returnPage, returnFocusId, deckScrollTop, returnStep, stacked: true };
}

export function enlarge(state, photo, photoFocusId, readerScrollTop, stage, facade) {
  return { ...state, layer: 'lightbox', photo, photoFocusId, readerScrollTop, stage, facade };
}

export function parentState(state) {
  if (state.layer === 'case') return page(state.returnPage, state.returnStep);
  const { photo, photoFocusId, readerScrollTop, stage, facade, ...origin } = state;
  return { ...origin, layer: 'case' };
}

export function keyStep({ key, repeat, altKey, ctrlKey, metaKey, shiftKey }) {
  if (repeat || altKey || ctrlKey || metaKey || shiftKey) return 0;
  if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(key)) return -1;
  if (['ArrowDown', 'ArrowRight', 'PageDown'].includes(key)) return 1;
  return 0;
}

// Freeze the boundary at gesture start, including groups starting during cooldown.
export function wheelGate(onInertia = () => {}) {
  let last = -Infinity, unlock = -Infinity, direction = 0;
  return (event, { scrollTop, scrollHeight, clientHeight }, now, enabled) => {
    const { deltaX, deltaY, ctrlKey } = event;
    const fresh = now - last >= 220;
    last = now;
    if (fresh && now >= unlock) direction = 0;
    if (!enabled || ctrlKey || Math.abs(deltaX) >= Math.abs(deltaY)) return 0;
    if (!fresh || now < unlock) {
      if (direction === Math.sign(deltaY)) onInertia(event);
      return 0;
    }
    const boundary = deltaY > 0 ? scrollHeight - clientHeight - scrollTop : scrollTop;
    if (boundary > 2) return 0;
    unlock = now + 600;
    direction = Math.sign(deltaY);
    return direction;
  };
}
