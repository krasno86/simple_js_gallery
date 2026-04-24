import { INITIAL_URLS } from './constants.js';
import { renderImage } from './gallery.js';

const init = () => {
  const gallery = document.querySelector('#simple_js_gallery');
  const btn = document.querySelector('.btn');
  const input = document.querySelector('input');

  INITIAL_URLS.forEach((url) => renderImage(gallery, url));

  btn.addEventListener('click', () => {
    const url = input.value.trim();
    if (url) {
      renderImage(gallery, url);
      input.value = '';
    } else {
      alert('Please enter a URL');
    }
  });
};

document.addEventListener('DOMContentLoaded', init);
