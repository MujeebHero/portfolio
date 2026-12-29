document.querySelectorAll('.project-gallery').forEach((gallery) => {
  const image = gallery.querySelector('.project-gallery-image');
  const openButton = gallery.querySelector('.project-gallery-open');
  const caption = gallery.querySelector('.project-gallery-caption');
  const count = gallery.querySelector('.project-gallery-count');
  const previous = gallery.querySelector('.project-gallery-previous');
  const next = gallery.querySelector('.project-gallery-next');
  const thumbnails = Array.from(gallery.querySelectorAll('.project-gallery-thumb'));

  if (!image || !openButton || !caption || !count || !previous || !next || thumbnails.length === 0) return;

  let activeIndex = 0;

  const showImage = (index, direction) => {
    activeIndex = (index + thumbnails.length) % thumbnails.length;
    const activeThumbnail = thumbnails[activeIndex];
    const imageSource = activeThumbnail.dataset.src;
    const imageAlt = activeThumbnail.dataset.alt;
    const imageCaption = activeThumbnail.dataset.caption;

    image.classList.remove('slide-next', 'slide-previous');
    void image.offsetWidth;
    image.src = imageSource;
    image.alt = imageAlt;
    image.classList.add(direction === 'previous' ? 'slide-previous' : 'slide-next');
    openButton.setAttribute('aria-label', `Open ${imageAlt} full screen`);
    caption.textContent = imageCaption;
    count.textContent = `${activeIndex + 1} / ${thumbnails.length}`;

    thumbnails.forEach((thumbnail, thumbnailIndex) => {
      thumbnail.setAttribute('aria-current', String(thumbnailIndex === activeIndex));
    });
  };

  thumbnails.forEach((thumbnail, index) => {
    thumbnail.addEventListener('click', () => showImage(index, index < activeIndex ? 'previous' : 'next'));
  });

  previous.disabled = thumbnails.length < 2;
  next.disabled = thumbnails.length < 2;
  previous.addEventListener('click', () => showImage(activeIndex - 1, 'previous'));
  next.addEventListener('click', () => showImage(activeIndex + 1, 'next'));

  const imageViewer = document.querySelector('#image-viewer');
  const imageViewerImage = document.querySelector('#image-viewer-image');
  const imageViewerTitle = document.querySelector('#image-viewer-title');
  const imageViewerClose = document.querySelector('.image-viewer-close');

  if (imageViewer && imageViewerImage && imageViewerTitle && imageViewerClose) {
    openButton.addEventListener('click', () => {
      imageViewerImage.src = image.currentSrc || image.src;
      imageViewerImage.alt = image.alt;
      imageViewerTitle.textContent = caption.textContent;

      if (typeof imageViewer.showModal === 'function') {
        imageViewer.showModal();
      } else {
        imageViewer.setAttribute('open', '');
      }
    });

    const closeImageViewer = () => {
      if (typeof imageViewer.close === 'function') {
        imageViewer.close();
      } else {
        imageViewer.removeAttribute('open');
      }
    };

    imageViewerClose.addEventListener('click', closeImageViewer);
    imageViewer.addEventListener('click', (event) => {
      if (event.target === imageViewer || event.target.classList.contains('image-viewer-content')) {
        closeImageViewer();
      }
    });
    imageViewer.addEventListener('close', () => {
      imageViewerImage.removeAttribute('src');
    });
  }

  gallery.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showImage(activeIndex - 1, 'previous');
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(activeIndex + 1, 'next');
    }
  });

  showImage(0, 'next');
});
