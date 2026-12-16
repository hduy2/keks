import { getData } from './api.js';
import { openBigPicture } from './mainphoto.js';

const RANDOM_PHOTOS_COUNT = 10;
const RENDER_DELAY = 500;
const ERROR_MESSAGE = 'Не удалось загрузить фотографии. Попробуйте обновить страницу';

const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture').content.querySelector('.picture');
const filtersBlockElement = document.querySelector('.img-filters');
const filtersFormElement = filtersBlockElement.querySelector('.img-filters__form');

const createPictureElement = (photo) => {
  const pictureElement = pictureTemplateElement.cloneNode(true);

  const imageElement = pictureElement.querySelector('.picture__img');
  imageElement.src = photo.url;
  imageElement.alt = photo.description;

  pictureElement.querySelector('.picture__likes').textContent = photo.likes;
  pictureElement.querySelector('.picture__comments').textContent = photo.comments.length;

  pictureElement.addEventListener('click', (evt) => {
    evt.preventDefault();
    openBigPicture(photo);
  });

  return pictureElement;
};

const showLoadError = () => {
  const errorElement = document.createElement('div');
  errorElement.classList.add('data-error');
  errorElement.textContent = ERROR_MESSAGE;
  errorElement.style.cssText = 'position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 16px; text-align: center; font-size: 20px; color: #ffffff; background-color: #d9534f;';

  document.body.append(errorElement);
};

const debounce = (callback, delay) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => callback(...args), delay);
  };
};

const getRandomPhotos = (photos) => {
  const remainingPhotos = photos.slice();
  const randomPhotos = [];

  while (randomPhotos.length < RANDOM_PHOTOS_COUNT && remainingPhotos.length > 0) {
    const randomIndex = Math.floor(Math.random() * remainingPhotos.length);
    randomPhotos.push(remainingPhotos.splice(randomIndex, 1)[0]);
  }

  return randomPhotos;
};

const getDiscussedPhotos = (photos) => photos.slice().sort((firstPhoto, secondPhoto) => secondPhoto.comments.length - firstPhoto.comments.length);

const filterHandlers = {
  'filter-default': (photos) => photos,
  'filter-random': getRandomPhotos,
  'filter-discussed': getDiscussedPhotos,
};

const clearPictures = () => {
  picturesContainerElement.querySelectorAll('.picture').forEach((picture) => picture.remove());
};

const showPictures = (photos) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createPictureElement(photo));
  });

  picturesContainerElement.append(fragment);
};

const setActiveFilterButton = (activeButtonElement) => {
  filtersFormElement
    .querySelectorAll('.img-filters__button')
    .forEach((buttonElement) => buttonElement.classList.remove('img-filters__button--active'));

  activeButtonElement.classList.add('img-filters__button--active');
};

const renderPictures = () => {
  getData()
    .then((photos) => {
      const updatePictures = debounce((filterId) => {
        clearPictures();
        showPictures(filterHandlers[filterId](photos));
      }, RENDER_DELAY);

      showPictures(photos);
      filtersBlockElement.classList.remove('img-filters--inactive');

      filtersFormElement.addEventListener('click', (evt) => {
        const buttonElement = evt.target.closest('.img-filters__button');

        if (!buttonElement) {
          return;
        }

        setActiveFilterButton(buttonElement);
        updatePictures(buttonElement.id);
      });
    })
    .catch(showLoadError);
};

export { renderPictures };
