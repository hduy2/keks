import { resetScale } from './scale.js';
import { resetEffects } from './effects.js';
import { sendData } from './api.js';

const MAX_HASHTAGS = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_REGEXP = /^#[a-zа-яё0-9]{1,19}$/i;

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('#upload-cancel');
const hashtagsInputElement = formElement.querySelector('.text__hashtags');
const descriptionInputElement = formElement.querySelector('.text__description');
const submitButtonElement = formElement.querySelector('#upload-submit');
const previewElement = formElement.querySelector('.img-upload__preview img');
const effectPreviewElements = formElement.querySelectorAll('.effects__preview');

const pristine = new Pristine(formElement, {
  classTo: 'img-upload__field-wrapper',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextClass: 'img-upload__error',
});

const parseHashtags = (value) => {
  const trimmedText = value.trim();

  if (trimmedText === '') {
    return [];
  }

  return trimmedText.split(/\s+/);
};

const checkHashtagsFormat = (value) => parseHashtags(value).every((hashtag) => HASHTAG_REGEXP.test(hashtag));

const checkHashtagsCount = (value) => parseHashtags(value).length <= MAX_HASHTAGS;

const checkHashtagsUnique = (value) => {
  const normalizedHashtags = parseHashtags(value).map((hashtag) => hashtag.toLowerCase());
  return new Set(normalizedHashtags).size === normalizedHashtags.length;
};

const checkDescriptionLength = (value) => value.length <= MAX_COMMENT_LENGTH;

pristine.addValidator(
  hashtagsInputElement,
  checkHashtagsFormat,
  'Хэш-тег начинается с #, состоит из букв и цифр, длина до 20 символов, хэш-теги разделяются пробелами'
);
pristine.addValidator(
  hashtagsInputElement,
  checkHashtagsCount,
  `Нельзя указать больше ${MAX_HASHTAGS} хэш-тегов`
);
pristine.addValidator(
  hashtagsInputElement,
  checkHashtagsUnique,
  'Хэш-теги не должны повторяться'
);
pristine.addValidator(
  descriptionInputElement,
  checkDescriptionLength,
  `Комментарий не может быть длиннее ${MAX_COMMENT_LENGTH} символов`
);

const isMessageOpened = () => Boolean(document.querySelector('.error, .success'));

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape' && !isMessageOpened()) {
    evt.preventDefault();
    closeForm();
  }
};

const onFieldKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.stopPropagation();
  }
};

const openForm = () => {
  const file = fileInputElement.files[0];

  if (!file) {
    return;
  }

  const imageUrl = URL.createObjectURL(file);
  previewElement.src = imageUrl;

  effectPreviewElements.forEach((effectPreviewElement) => {
    effectPreviewElement.style.backgroundImage = `url("${imageUrl}")`;
  });

  overlayElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

function closeForm() {
  overlayElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);

  if (previewElement.src.startsWith('blob:')) {
    URL.revokeObjectURL(previewElement.src);
  }

  formElement.reset();
  fileInputElement.value = '';
  pristine.reset();
  resetScale();
  resetEffects();
}

fileInputElement.addEventListener('change', openForm);
cancelButtonElement.addEventListener('click', closeForm);
hashtagsInputElement.addEventListener('keydown', onFieldKeydown);
descriptionInputElement.addEventListener('keydown', onFieldKeydown);

const showMessage = (type) => {
  const messageElement = document.querySelector(`#${type}`).content.querySelector(`.${type}`).cloneNode(true);
  const closeButtonElement = messageElement.querySelector(`.${type}__button`);

  const onMessageKeydown = (evt) => {
    if (evt.key === 'Escape') {
      evt.preventDefault();
      evt.stopPropagation();
      closeMessage();
    }
  };

  function closeMessage() {
    messageElement.remove();
    document.removeEventListener('keydown', onMessageKeydown);
  }

  closeButtonElement.addEventListener('click', closeMessage);
  messageElement.addEventListener('click', (evt) => {
    if (!evt.target.closest(`.${type}__inner`)) {
      closeMessage();
    }
  });
  document.addEventListener('keydown', onMessageKeydown);

  document.body.append(messageElement);
};

formElement.addEventListener('submit', (evt) => {
  evt.preventDefault();

  if (!pristine.validate()) {
    return;
  }

  submitButtonElement.disabled = true;

  sendData(new FormData(formElement))
    .then(() => {
      closeForm();
      showMessage('success');
    })
    .catch(() => {
      showMessage('error');
    })
    .finally(() => {
      submitButtonElement.disabled = false;
    });
});
