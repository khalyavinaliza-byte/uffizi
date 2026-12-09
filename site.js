'use strict';
const videos = Array.from(document.querySelectorAll('video'));
for (const video of videos) {
  video.addEventListener('play', () => {
    for (const other of videos) if (other !== video) other.pause();
  });
  video.addEventListener('error', () => {
    if (video.nextElementSibling?.classList.contains('video-error')) return;
    const note = document.createElement('p');
    note.className = 'video-error';
    note.setAttribute('role', 'status');
    const link = document.createElement('a');
    link.href = video.currentSrc || video.src;
    link.textContent = 'Открыть видео отдельно';
    link.target = '_blank';
    link.rel = 'noopener';
    note.append('Не удалось загрузить плеер. ', link);
    video.after(note);
  });
}
window.addEventListener('pagehide', () => videos.forEach(video => video.pause()));
