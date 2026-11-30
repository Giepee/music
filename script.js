const trackInfo = {
  'GoWGGiWDsac': { title: 'Feel', subtitle: 'DAVIDO · TIMELESS', videoTitle: 'Davido — Feel official video' },
  '3Iyuym-Gci0': { title: 'Fall', subtitle: 'DAVIDO · SINGLE', videoTitle: 'Davido — Fall official video' }
};
const iframe = document.querySelector('#music-player');
const nowTitle = document.querySelector('#now-title');
const nowSubtitle = document.querySelector('#now-subtitle');
document.querySelectorAll('[data-play]').forEach(control => {
  control.addEventListener('click', () => {
    const id = control.dataset.play;
    const info = trackInfo[id] || trackInfo['GoWGGiWDsac'];
    iframe.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;
    iframe.title = info.videoTitle;
    nowTitle.textContent = info.title;
    nowSubtitle.textContent = info.subtitle;
  });
});
document.querySelectorAll('.filter').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelector('.filter.active')?.classList.remove('active');
    button.classList.add('active');
    const filter = button.dataset.filter;
    document.querySelectorAll('.release-card').forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.type !== filter);
    });
  });
});
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
}));

