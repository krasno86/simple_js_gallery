import { getImageOrientationClass } from './utils.js';

export const renderImage = (container, url) => {
  const img = document.createElement('img');
  img.height = 200;

  img.addEventListener(
    'load',
    () => {
      const orientation = getImageOrientationClass(
        img.naturalWidth,
        img.naturalHeight,
      );
      img.classList.add(orientation);
      container.append(img);
    },
    { once: true },
  );

  img.addEventListener(
    'error',
    () => {
      const pEl = document.createElement('p');
      pEl.className = 'error-message';
      pEl.style.color = 'red';
      pEl.textContent = `Image with url: ${url} - not found`;
      container.append(pEl);
    },
    { once: true },
  );

  img.src = url;
};
