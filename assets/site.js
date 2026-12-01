(() => {
  const search = document.querySelector('.search-dialog');
  const searchButton = document.querySelector('[data-search-open]');
  const gallery = document.querySelector('.lightbox');
  const canOpenDialog = typeof HTMLDialogElement !== 'undefined'
    && typeof HTMLDialogElement.prototype.showModal === 'function';

  if (!canOpenDialog) return;

  if (search && searchButton && Array.isArray(window.siteSearchData)) {
    const field = search.querySelector('input');
    const status = search.querySelector('.search-status');
    const results = search.querySelector('.search-results');
    const normalize = value => value.toLocaleLowerCase('en')
      .normalize('NFD').replace(/\p{Diacritic}/gu, '');

    searchButton.hidden = false;
    searchButton.addEventListener('click', () => {
      search.showModal();
      field.focus();
    });
    field.addEventListener('input', () => {
      const query = normalize(field.value.trim());
      results.replaceChildren();

      if (!query) {
        status.textContent = 'Enter a search term.';
        return;
      }

      const terms = query.split(/\s+/);
      const matches = window.siteSearchData
        .map(page => {
          const title = normalize(page.title);
          const text = normalize(page.text);
          const score = terms.every(term => title.includes(term) || text.includes(term))
            ? 1 + terms.filter(term => title.includes(term)).length * 2 + Number(title.includes(query))
            : 0;
          return { ...page, score };
        })
        .filter(page => page.score > 0)
        .sort((a, b) => b.score - a.score);

      status.textContent = matches.length > 10
        ? `Showing 10 of ${matches.length} results`
        : matches.length === 1 ? '1 result' : `${matches.length} results`;

      for (const page of matches.slice(0, 10)) {
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = page.url;
        link.textContent = page.title;
        item.append(link);
        results.append(item);
      }
    });
    results.addEventListener('click', event => {
      if (event.target.closest('a')) search.close();
    });
  }

  if (gallery) {
    const photos = Array.from(document.querySelectorAll('.gallery a'));
    const photo = gallery.querySelector('img');
    const count = gallery.querySelector('.gallery-count');
    let active = 0;

    function showPhoto(index) {
      active = (index + photos.length) % photos.length;
      const link = photos[active];
      photo.src = link.getAttribute('href');
      photo.alt = link.querySelector('img').alt;
      count.textContent = `${active + 1} of ${photos.length} · ${photo.alt}`;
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
  }
})();
