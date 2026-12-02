const EFFECTS = {
  chrome: { filter: 'grayscale', min: 0, max: 1, step: 0.1, unit: '' },
  sepia: { filter: 'sepia', min: 0, max: 1, step: 0.1, unit: '' },
  marvin: { filter: 'invert', min: 0, max: 100, step: 1, unit: '%' },
  phobos: { filter: 'blur', min: 0, max: 3, step: 0.1, unit: 'px' },
  heat: { filter: 'brightness', min: 1, max: 3, step: 0.1, unit: '' }
};

const preview = document.querySelector('.img-upload__preview img');
const effectsList = document.querySelector('.effects__list');
const effectLevel = document.querySelector('.img-upload__effect-level');
const effectValue = document.querySelector('.effect-level__value');
const slider = document.querySelector('.effect-level__slider');

let currentEffect = 'none';

noUiSlider.create(slider, {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower'
});

const resetEffects = () => {
  currentEffect = 'none';
  preview.style.filter = '';
  effectValue.value = '';
  effectLevel.classList.add('hidden');
};

slider.noUiSlider.on('update', () => {
  if (currentEffect === 'none') {
    return;
  }

  const effect = EFFECTS[currentEffect];
  const value = slider.noUiSlider.get();

  effectValue.value = value;
  preview.style.filter = effect.filter + '(' + value + effect.unit + ')';
});

effectsList.addEventListener('change', (evt) => {
  if (evt.target.value === 'none') {
    resetEffects();
    return;
  }

  currentEffect = evt.target.value;
  const effect = EFFECTS[currentEffect];

  effectLevel.classList.remove('hidden');
  slider.noUiSlider.updateOptions({
    range: { min: effect.min, max: effect.max },
    step: effect.step,
    start: effect.max
  });
});

resetEffects();

export { resetEffects };
