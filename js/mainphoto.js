const COMMENTS_STEP = 5;
const AVATAR_SIZE = 35;

const bigPictureElement = document.querySelector('.big-picture');
const bigImageElement = bigPictureElement.querySelector('.big-picture__img img');
const likesCountElement = bigPictureElement.querySelector('.likes-count');
const commentsListElement = bigPictureElement.querySelector('.social__comments');
const captionElement = bigPictureElement.querySelector('.social__caption');
const commentCounterElement = bigPictureElement.querySelector('.social__comment-count');
const commentsLoaderElement = bigPictureElement.querySelector('.comments-loader');
const closeButtonElement = bigPictureElement.querySelector('#picture-cancel');

let currentComments = [];
let shownCount = 0;

const createCommentElement = (comment) => {
  const commentElement = document.createElement('li');
  commentElement.classList.add('social__comment');

  const avatarElement = document.createElement('img');
  avatarElement.classList.add('social__picture');
  avatarElement.src = comment.avatar;
  avatarElement.alt = comment.name;
  avatarElement.width = AVATAR_SIZE;
  avatarElement.height = AVATAR_SIZE;

  const textElement = document.createElement('p');
  textElement.classList.add('social__text');
  textElement.textContent = comment.message;

  commentElement.append(avatarElement, textElement);

  return commentElement;
};

const showMoreComments = () => {
  const nextCount = Math.min(shownCount + COMMENTS_STEP, currentComments.length);
  const fragment = document.createDocumentFragment();

  for (let i = shownCount; i < nextCount; i++) {
    fragment.append(createCommentElement(currentComments[i]));
  }

  commentsListElement.append(fragment);
  shownCount = nextCount;

  commentCounterElement.innerHTML = `<span class="social__comment-shown-count">${shownCount}</span> из <span class="social__comment-total-count">${currentComments.length}</span> комментариев`;

  if (shownCount === currentComments.length) {
    commentsLoaderElement.classList.add('hidden');
  }
};

const onDocumentKeydown = (evt) => {
  if (evt.key === 'Escape') {
    evt.preventDefault();
    closeBigPicture();
  }
};

function closeBigPicture() {
  bigPictureElement.classList.add('hidden');
  document.body.classList.remove('modal-open');

  document.removeEventListener('keydown', onDocumentKeydown);
}

const openBigPicture = (photo) => {
  bigImageElement.src = photo.url;
  bigImageElement.alt = photo.description;
  likesCountElement.textContent = photo.likes;
  captionElement.textContent = photo.description;

  currentComments = photo.comments;
  shownCount = 0;
  commentsListElement.innerHTML = '';

  commentCounterElement.classList.remove('hidden');
  commentsLoaderElement.classList.remove('hidden');

  showMoreComments();

  bigPictureElement.classList.remove('hidden');
  document.body.classList.add('modal-open');

  document.addEventListener('keydown', onDocumentKeydown);
};

commentsLoaderElement.addEventListener('click', showMoreComments);
closeButtonElement.addEventListener('click', closeBigPicture);

export { openBigPicture };
