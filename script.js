document.addEventListener('DOMContentLoaded', () => {

  const gallery         = document.getElementById('gallery');
  const filterButtons    = document.querySelectorAll('.filter-btn');

  const lightbox         = document.getElementById('lightbox');
  const lightboxImg       = document.getElementById('lightbox-img');
  const lightboxCaption   = document.getElementById('lightbox-caption');
  const closeBtn          = document.getElementById('lightbox-close');
  const prevBtn            = document.getElementById('lightbox-prev');
  const nextBtn            = document.getElementById('lightbox-next');

  const allItems = Array.from(gallery.querySelectorAll('.gallery-item'));

  let visibleItems = [...allItems];
  let currentIndex = 0;

  function getItemData(item) {
    const img = item.querySelector('img');
    const title = item.querySelector('.cap-title')?.textContent || '';
    const tag = item.querySelector('.cap-tag')?.textContent || '';
    return {
      src: img.dataset.full || img.src,
      alt: img.alt,
      caption: title && tag ? `${title} — ${tag}` : (title || img.alt)
    };
  }

  function updateVisibleItems() {
    visibleItems = allItems.filter(item => !item.classList.contains('hidden'));
  }

  function applyFilter(filterValue) {
    allItems.forEach(item => {
      const matches = filterValue === 'all' || item.dataset.category === filterValue;

      if (matches) {
        item.classList.remove('hidden');
        item.classList.remove('show');
        void item.offsetWidth;
        item.classList.add('show');
      } else {
        item.classList.add('hidden');
      }
    });

    updateVisibleItems();
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilter(btn.dataset.filter);
    });
  });

  function openLightbox(item) {
    updateVisibleItems();
    currentIndex = visibleItems.indexOf(item);
    if (currentIndex === -1) currentIndex = 0;
    renderLightboxImage();

    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderLightboxImage() {
    const item = visibleItems[currentIndex];
    if (!item) return;
    const data = getItemData(item);

    lightboxImg.style.opacity = 0;
    setTimeout(() => {
      lightboxImg.src = data.src;
      lightboxImg.alt = data.alt;
      lightboxCaption.textContent = data.caption;
      lightboxImg.style.opacity = 1;
    }, 120);
  }

  function showNext() {
    if (visibleItems.length === 0) return;
    currentIndex = (currentIndex + 1) % visibleItems.length;
    renderLightboxImage();
  }

  function showPrev() {
    if (visibleItems.length === 0) return;
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    renderLightboxImage();
  }

  allItems.forEach(item => {
    item.addEventListener('click', () => openLightbox(item));
  });

  closeBtn.addEventListener('click', closeLightbox);
  nextBtn.addEventListener('click', showNext);
  prevBtn.addEventListener('click', showPrev);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;

    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowRight':
        showNext();
        break;
      case 'ArrowLeft':
        showPrev();
        break;
    }
  });

  allItems.forEach(item => item.classList.add('show'));
});
