const root = document.querySelector('main.page');
const button = document.getElementById('toggle-play');
const label = document.getElementById('play-state-label');

button.addEventListener('click', () => {
  const paused = root.classList.toggle('paused');
  label.textContent = paused ? 'Status: paused' : 'Status: running';
});
