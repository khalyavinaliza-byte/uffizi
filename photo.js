'use strict';
(() => {
  const links = Array.from(document.querySelectorAll('.photo-link'));
  const viewer = document.querySelector('.photo-viewer');
  if (!links.length || !viewer || typeof viewer.showModal !== 'function') return;

  const image = viewer.querySelector('#photo-viewer-image');
  const title = viewer.querySelector('#photo-viewer-title');
  const edition = viewer.querySelector('#photo-viewer-edition');
  const counter = viewer.querySelector('#photo-viewer-counter');
  const original = viewer.querySelector('#photo-viewer-original');
  const closeButton = viewer.querySelector('[data-close]');
  let currentIndex = 0;
  let openingLink = null;

  function showPhoto(index) {
    currentIndex = (index + links.length) % links.length;
    const link = links[currentIndex];
    const source = link.querySelector('img');
    image.alt = source.alt;
    image.src = link.href;
    title.textContent = link.dataset.caption;
    edition.textContent = link.dataset.edition;
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${links.length}`;
    original.href = link.href;
  }

  links.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button > 0) return;
      event.preventDefault();
      openingLink = link;
      showPhoto(index);
      viewer.showModal();
      document.body.classList.add('photo-viewer-open');
      closeButton.focus({ preventScroll: true });
    });
  });

  closeButton.addEventListener('click', () => viewer.close());
  viewer.querySelector('[data-previous]').addEventListener('click', () => showPhoto(currentIndex - 1));
  viewer.querySelector('[data-next]').addEventListener('click', () => showPhoto(currentIndex + 1));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('photo-viewer-open');
    if (openingLink) openingLink.focus({ preventScroll: true });
  });
})();
