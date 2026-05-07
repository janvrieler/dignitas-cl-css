const widthInput = document.getElementById('width-input');
const heightInput = document.getElementById('height-input');
const paddingInput = document.getElementById('padding-input');
const borderInput = document.getElementById('border-input');

const widthValue = document.getElementById('width-value');
const heightValue = document.getElementById('height-value');
const paddingValue = document.getElementById('padding-value');
const borderValue = document.getElementById('border-value');

const metricsContent = document.getElementById('metrics-content');
const metricsBorder = document.getElementById('metrics-border');

function updateMetrics(target, sizingMode, declaredWidth, declaredHeight, padding, border) {
  const totalWidth =
    sizingMode === 'content-box'
      ? declaredWidth + 2 * (padding + border)
      : declaredWidth;
  const totalHeight =
    sizingMode === 'content-box'
      ? declaredHeight + 2 * (padding + border)
      : declaredHeight;

  const contentWidth =
    sizingMode === 'content-box'
      ? declaredWidth
      : Math.max(0, declaredWidth - 2 * (padding + border));
  const contentHeight =
    sizingMode === 'content-box'
      ? declaredHeight
      : Math.max(0, declaredHeight - 2 * (padding + border));

  target.textContent =
    'box-sizing: ' +
    sizingMode +
    ' | total: ' +
    totalWidth +
    'x' +
    totalHeight +
    ' | content: ' +
    contentWidth +
    'x' +
    contentHeight;
}

function updatePlayground() {
  const width = Number(widthInput.value);
  const height = Number(heightInput.value);
  const padding = Number(paddingInput.value);
  const border = Number(borderInput.value);

  document.documentElement.style.setProperty('--demo-width', width + 'px');
  document.documentElement.style.setProperty('--demo-height', height + 'px');
  document.documentElement.style.setProperty('--demo-padding', padding + 'px');
  document.documentElement.style.setProperty('--demo-border', border + 'px');

  widthValue.textContent = width + 'px';
  heightValue.textContent = height + 'px';
  paddingValue.textContent = padding + 'px';
  borderValue.textContent = border + 'px';

  updateMetrics(metricsContent, 'content-box', width, height, padding, border);
  updateMetrics(metricsBorder, 'border-box', width, height, padding, border);
}

[widthInput, heightInput, paddingInput, borderInput].forEach((input) => {
  input.addEventListener('input', updatePlayground);
});

updatePlayground();
