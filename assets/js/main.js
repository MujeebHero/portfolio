const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('#nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    navLinks.classList.toggle('open', isOpen);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
      navLinks.classList.remove('open');
    });
  });
}

const downloadRequestForm = document.querySelector('#download-request-form');
const releaseDownload = document.querySelector('#release-download');
const downloadStatus = document.querySelector('#download-status');
if (downloadRequestForm && releaseDownload) {
  downloadRequestForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!downloadRequestForm.reportValidity()) return;
    downloadRequestForm.hidden = true;
    releaseDownload.hidden = false;
    if (downloadStatus) {
      downloadStatus.textContent = 'Vendora is ready to download.';
    }
    releaseDownload.focus();
  });
}

const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

const newYearDialog = document.querySelector('#new-year-dialog');
if (newYearDialog && newYearDialog.dataset.enabled !== 'false') {
  if (typeof newYearDialog.showModal === 'function') {
    newYearDialog.showModal();
  } else {
    newYearDialog.setAttribute('open', '');
  }

  newYearDialog.querySelectorAll('[data-close-new-year]').forEach((button) => {
    button.addEventListener('click', () => {
      if (typeof newYearDialog.close === 'function') {
        newYearDialog.close();
      } else {
        newYearDialog.removeAttribute('open');
      }
    });
  });

  newYearDialog.addEventListener('click', (event) => {
    if (event.target === newYearDialog) {
      if (typeof newYearDialog.close === 'function') {
        newYearDialog.close();
      } else {
        newYearDialog.removeAttribute('open');
      }
    }
  });
}

const imageViewer = document.querySelector('#image-viewer');
const imageViewerImage = document.querySelector('#image-viewer-image');
const imageViewerTitle = document.querySelector('#image-viewer-title');
const imageViewerClose = document.querySelector('.image-viewer-close');

if (imageViewer && imageViewerImage && imageViewerTitle && imageViewerClose) {
  document.querySelectorAll('.screenshot-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const sourceImage = trigger.querySelector('img');
      if (!sourceImage) return;

      imageViewerImage.src = sourceImage.src;
      imageViewerImage.alt = sourceImage.alt;
      imageViewerTitle.textContent = sourceImage.alt;

      if (typeof imageViewer.showModal === 'function') {
        imageViewer.showModal();
      } else {
        imageViewer.setAttribute('open', '');
      }
    });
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
