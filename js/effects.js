const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' },
};

const DEFAULT_EFFECT = 'none';

const previewElement = document.querySelector('.img-upload__preview img');
const effectsListElement = document.querySelector('.effects__list');
const effectLevelElement = document.querySelector('.img-upload__effect-level');
const effectValueElement = document.querySelector('.effect-level__value');
const sliderElement = document.querySelector('.effect-level__slider');

let currentEffect = DEFAULT_EFFECT;

noUiSlider.create(sliderElement, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
});

const resetEffects = () => {
  currentEffect = DEFAULT_EFFECT;
  previewElement.style.filter = '';
  effectValueElement.value = '';
  effectLevelElement.classList.add('hidden');
};

sliderElement.noUiSlider.on('update', () => {
  if (currentEffect === DEFAULT_EFFECT) {
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = Number(sliderElement.noUiSlider.get());

  effectValueElement.value = value;
  previewElement.style.filter = `${effect.filter}(${value}${effect.unit})`;
});

effectsListElement.addEventListener('change', (evt) => {
  if (evt.target.value === DEFAULT_EFFECT) {
    resetEffects();
    return;
  }

  currentEffect = evt.target.value;
  const effect = EFFECTS[currentEffect];

  effectLevelElement.classList.remove('hidden');
  sliderElement.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max,
  });
});

resetEffects();

export { resetEffects };
