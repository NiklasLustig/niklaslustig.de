// Ersetzt [data-video]-Knöpfe an Ort und Stelle durch den YouTube-Player, erst
// wenn jemand klickt. Vorher geht keine Anfrage an Google.
document.querySelectorAll<HTMLButtonElement>('[data-video]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = `https://www.youtube-nocookie.com/embed/${btn.dataset.video}?autoplay=1`;
    frame.title = btn.dataset.title ?? 'Aufnahme';
    frame.allow = 'accelerometer; autoplay; encrypted-media; picture-in-picture';
    frame.allowFullscreen = true;
    // Das CSS des Entwurfs gestaltet .video-frame.
    frame.className = 'video-frame';
    btn.replaceWith(frame);
    frame.focus();
  });
});
