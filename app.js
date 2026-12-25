(() => {
  const dateEl = document.getElementById('date');
  const timeEl = document.getElementById('time');
  const dateFmt = new Intl.DateTimeFormat('tr-TR', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric'
  });
  const timeFmt = new Intl.DateTimeFormat('tr-TR', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
  function updateClock() {
    const now = new Date();
    dateEl.textContent = dateFmt.format(now);
    timeEl.textContent = timeFmt.format(now);
    timeEl.dateTime = now.toISOString();
  }
  updateClock();
  setInterval(updateClock, 1000);

  const button = document.getElementById('fullscreen');
  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) await document.documentElement.requestFullscreen();
      else await document.exitFullscreen();
    } catch (err) { console.warn('Tam ekran açılamadı:', err); }
  }
  button.addEventListener('click', toggleFullscreen);
  document.addEventListener('fullscreenchange', () => {
    const active = Boolean(document.fullscreenElement);
    button.textContent = active ? '⤢' : '⛶';
    button.setAttribute('aria-label', active ? 'Tam ekrandan çık' : 'Tam ekrana geç');
  });
})();
