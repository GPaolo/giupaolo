(() => {
  const gallery = document.querySelector('.lightbox');
  const canOpenDialog = typeof HTMLDialogElement !== 'undefined'
    && typeof HTMLDialogElement.prototype.showModal === 'function';

  if (!gallery || !canOpenDialog) return;

  const photos = Array.from(document.querySelectorAll('.gallery a'));
  const photo = gallery.querySelector('img');
  let active = 0;

  function showPhoto(index) {
    active = (index + photos.length) % photos.length;
    const link = photos[active];
    photo.src = link.getAttribute('href');
  }

  photos.forEach((link, index) => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      showPhoto(index);
      gallery.showModal();
    });
  });
  gallery.querySelector('[data-photo-prev]').addEventListener('click', () => showPhoto(active - 1));
  gallery.querySelector('[data-photo-next]').addEventListener('click', () => showPhoto(active + 1));
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showPhoto(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  gallery.addEventListener('click', event => {
    if (event.target === gallery) gallery.close();
  });
})();
