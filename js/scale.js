const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;
const PERCENT_DIVISOR = 100;

const scaleSmallerElement = document.querySelector('.scale__control--smaller');
const scaleBiggerElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewElement = document.querySelector('.img-upload__preview img');

let currentScale = SCALE_DEFAULT;

const setScale = (value) => {
  currentScale = value;
  scaleValueElement.value = `${currentScale}%`;
  previewElement.style.transform = `scale(${currentScale / PERCENT_DIVISOR})`;
};

const resetScale = () => setScale(SCALE_DEFAULT);

scaleSmallerElement.addEventListener('click', () => {
  if (currentScale > SCALE_MIN) {
    setScale(currentScale - SCALE_STEP);
  }
});

scaleBiggerElement.addEventListener('click', () => {
  if (currentScale < SCALE_MAX) {
    setScale(currentScale + SCALE_STEP);
  }
});

export { resetScale };
