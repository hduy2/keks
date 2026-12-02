const SCALE_STEP = 25;
const SCALE_MIN = 25;
const SCALE_MAX = 100;
const SCALE_DEFAULT = 100;

const scaleSmaller = document.querySelector('.scale__control--smaller');
const scaleBigger = document.querySelector('.scale__control--bigger');
const scaleValue = document.querySelector('.scale__control--value');
const preview = document.querySelector('.img-upload__preview img');

let scale = SCALE_DEFAULT;

const setScale = (value) => {
  scale = value;
  scaleValue.value = scale + '%';
  preview.style.transform = 'scale(' + scale / 100 + ')';
};

const resetScale = () => setScale(SCALE_DEFAULT);

scaleSmaller.addEventListener('click', () => {
  if (scale > SCALE_MIN) {
    setScale(scale - SCALE_STEP);
  }
});

scaleBigger.addEventListener('click', () => {
  if (scale < SCALE_MAX) {
    setScale(scale + SCALE_STEP);
  }
});

export { resetScale };
