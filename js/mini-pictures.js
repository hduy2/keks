import { getData } from './api.js';
import { openBigPicture } from './mainphoto.js';

const picturesBlock = document.querySelector('.pictures');
const template = document.querySelector('#picture').content.querySelector('.picture');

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

function render() {
  getData()
    .then((photos) => {
      const fragment = document.createDocumentFragment();

      for (let i = 0; i < photos.length; i++) {
        const picture = create(photos[i]);
        fragment.appendChild(picture);
      }

      picturesBlock.appendChild(fragment);
    })
    .catch(showLoadError);
}

export { render };
