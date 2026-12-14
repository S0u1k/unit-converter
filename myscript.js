const feetInput = document.getElementById('feet');
const inchInput = document.getElementById('inch');

function formatValue(value) {
  return Number.isInteger(value) ? value : Number(value.toFixed(2));
}

feetInput.addEventListener('input', function () {
  const rawValue = this.value.trim();
  if (rawValue === '') {
    inchInput.value = '';
    return;
  }

  const feet = Number(rawValue);
  if (Number.isNaN(feet)) {
    inchInput.value = '';
    return;
  }

  inchInput.value = formatValue(feet * 12);
});

inchInput.addEventListener('input', function () {
  const rawValue = this.value.trim();
  if (rawValue === '') {
    feetInput.value = '';
    return;
  }

  const inches = Number(rawValue);
  if (Number.isNaN(inches)) {
    feetInput.value = '';
    return;
  }

  feetInput.value = formatValue(inches / 12);
});
