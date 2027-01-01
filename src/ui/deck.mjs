import { profile, steps, videos } from '../data/siteData.mjs';
import { keyStep, wheelGate } from '../domain/deckState.mjs';

export const $ = selector => document.querySelector(selector);
export const focus = node => node.focus({ preventScroll: true });

export function choices(group, labels, select, initial = 0) {
  function activate(index, clicked = false) {
    if (!Number.isInteger(index) || !labels[index]) index = 0;
    Array.from(group.children).forEach((item, i) => item.setAttribute('aria-pressed', i === index));
    select(index, clicked);
  }
  labels.forEach((label, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => activate(i, true));
    group.append(button);
  });
  activate(initial);
  return activate;
}

export function copyControl(button, value, status) {
  if (!value || value.includes('[待填]')) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(value);
      status.textContent = '已复制';
    } catch {
      status.textContent = '长按或选择复制　';
      const link = document.createElement('span');
      link.textContent = value;
      status.append(link);
    }
  });
}

function mountVideos() {
  videos.forEach((video, i) => {
    const card = $('#video-card').content.cloneNode(true);
    card.querySelector('img').src = './assets/' + video.cover;
    card.querySelector('h3').textContent = video.title;
    card.querySelector('.summary').textContent = video.description;
    card.querySelector('.note').textContent = video.tools;
    card.querySelector('.related').id = 'related-' + i;
    card.querySelectorAll('a[target]').forEach(link => link.href = video.url);
    copyControl(card.querySelector('button'), video.url, card.querySelector('.feedback'));
    $('#videos').append(card);
  });
}

export function initDeck(turn, openCase, saveStep) {
  const drawer = $('#drawer');
  const desktop = matchMedia('(min-width: 861px) and (pointer: fine)');
  $('#drawer nav').append(...Array.from($('#chapters').children, link => link.cloneNode(true)));
  $('#menu').onclick = () => drawer.showModal();
  drawer.onclick = event => {
    if (event.target === drawer || event.target.closest('.close')) drawer.close();
  };
  matchMedia('(max-width: 860px)').onchange = () => drawer.close();
  const selectStep = choices($('#steps'), steps.map(step => step.title), (index, clicked) => {
    const step = steps[index];
    $('#question').textContent = step.question;
    $('#answer').textContent = step.answer;
    $('#tools').textContent = '所用环节　' + step.tools;
    $('#evidence').href = '#case/' + step.slug;
    $('#evidence').textContent = step.slug === 'catering' ? '看餐饮案例 →' : '看茶室复盘 →';
    if (clicked) saveStep(index);
  });
  $('#contact').textContent = '电话 / 微信 / 邮箱：' + profile.contact;
  copyControl($('#copy-contact'), profile.contact, $('#p5 .feedback'));

  let current;
  $('#prev').onclick = () => turn(current - 1);
  $('#next').onclick = () => turn(current + 1);
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    drawer.close();
    if (link.hash.startsWith('#case/')) openCase(link.hash.slice(6), link.id);
    else turn(Number(link.hash.at(-1)));
  });
  const blocked = event => $('#deck').hidden || drawer.open ||
    event.target.closest?.('input, textarea, select, [contenteditable], [role="slider"]');
  document.addEventListener('keydown', event => {
    if (blocked(event)) return;
    const step = keyStep(event);
    if (step) {
      event.preventDefault();
      turn(current + step);
    }
  });
  const gate = wheelGate(event => event.preventDefault());
  document.addEventListener('wheel', event => {
    const step = gate(event, $('#pages'), performance.now(), desktop.matches && !blocked(event));
    if (step) {
      event.preventDefault();
      turn(current + step);
    }
  }, { passive: false });

  return (n, origin, step) => {
    current = n;
    const active = $('#p' + n);
    for (const section of $('#pages').children) section.hidden = section !== active;
    for (const img of active.querySelectorAll('img[data-src]:not([src])')) img.src = img.dataset.src;
    if (n === 3) selectStep(step);
    if (n === 4 && !$('#videos').childElementCount) mountVideos();
    document.querySelectorAll('nav a').forEach(link => {
      if (link.hash === '#p/' + n) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    $('#number').textContent = '0' + n;
    $('#prev').disabled = n === 1;
    $('#next').disabled = n === 5;
    const returning = origin?.returnPage === n;
    $('#pages').scrollTop = returning ? origin.deckScrollTop || 0 : 0;
    const target = returning && document.getElementById(origin.returnFocusId);
    focus(target || active.querySelector('h1,h2'));
  };
}
