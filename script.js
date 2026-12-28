// La lanterne descend dans la mine avec la page, et une seule terre est ouverte à la fois.
(() => {
  const film = document.querySelector('.film video'), lire = document.querySelector('.film-lire');
  if (film && lire) {
    const jouer = () => { lire.hidden = true; film.controls = true; film.play().catch(() => {}); };
    film.controls = false; lire.hidden = false;
    lire.addEventListener('click', () => { jouer(); film.focus(); });
    film.addEventListener('ended', () => { film.controls = false; film.load(); lire.hidden = false; });
    document.querySelector('[data-film]')?.addEventListener('click', jouer);
  }
  const descente = document.querySelector('.descente'), ombre = document.querySelector('.ombre');
  if (descente && ombre && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let prevu = false;
    const eclairer = () => {
      prevu = false;
      const r = descente.getBoundingClientRect();
      const y = Math.min(1, Math.max(0, (innerHeight * .5 - r.top) / r.height));
      ombre.style.setProperty('--y', (y * 100).toFixed(2) + '%');
    };
    const demander = () => { if (!prevu) { prevu = true; requestAnimationFrame(eclairer); } };
    addEventListener('scroll', demander, { passive: true }); addEventListener('resize', demander); eclairer();
    descente.classList.add('eclairee');
  }
  const veines = [...document.querySelectorAll('.veine')];
  for (const v of veines) v.addEventListener('click', () => veines.forEach(x => x.setAttribute('aria-expanded', x === v)));
})();
