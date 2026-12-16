import { getData } from './api.js';
import { openBigPicture } from './mainphoto.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;

const picturesBlock = document.querySelector('.pictures');
const template = document.querySelector('#picture').content.querySelector('.picture');
const filtersBlock = document.querySelector('.img-filters');
const filtersForm = filtersBlock.querySelector('.img-filters__form');

function create(photo) {
  const element = template.cloneNode(true);

  const image = element.querySelector('.picture__img');
  image.src = photo.url;
  image.alt = photo.description;

  element.querySelector('.picture__likes').textContent = photo.likes;
  element.querySelector('.picture__comments').textContent = photo.comments.length;

  element.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return element;
}

function showLoadError() {
  const element = document.createElement('div');
  element.textContent = 'Не удалось загрузить фотографии. Попробуйте обновить страницу';
  element.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 16px; text-align: center; font-size: 20px; color: #ffffff; background-color: #d9534f;';

  document.body.append(element);
}

function debounce(callback, delay) {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
}

function getRandomPhotos(photos) {
  const rest = photos.slice();
  const result = [];

  while (result.length < RANDOM_PHOTOS_COUNT && rest.length > 0) {
    const index = Math.floor(Math.random() * rest.length);
    result.push(rest.splice(index, 1)[0]);
  }

  return result;
}

function getDiscussedPhotos(photos) {
  return photos.slice().sort((a, b) => b.comments.length - a.comments.length);
}

const filters = {
  'filter-default': (photos) => photos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos
};

function clearPictures() {
  picturesBlock.querySelectorAll('.picture').forEach((picture) => picture.remove());
}

function showPictures(photos) {
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < photos.length; i++) {
    const picture = create(photos[i]);
    fragment.appendChild(picture);
  }

  picturesBlock.appendChild(fragment);
}

function render() {
  getData()
    .then((photos) => {
      const updatePictures = debounce((filterId) => {
        clearPictures();
        showPictures(filters[filterId](photos));
      }, RENDER_DELAY);

      showPictures(photos);
      filtersBlock.classList.remove('img-filters--inactive');

      filtersForm.addEventListener('click', (evt) => {
        const button = evt.target.closest('.img-filters__button');

        if (!button) {
          return;
        }

        filtersForm.querySelector('.img-filters__button--active').classList.remove('img-filters__button--active');
        button.classList.add('img-filters__button--active');

        updatePictures(button.id);
      });
    })
    .catch(showLoadError);
}

export { render };
