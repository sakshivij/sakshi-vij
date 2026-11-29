// Collapses the top navigation into a menu button on small screens.
{
  const top = document.querySelector('.top');
  const nav = top && top.querySelector('.nav');
  if (top && nav) {
    nav.id = nav.id || 'mainnav';
    const btn = document.createElement('button');
    btn.className = 'menu';
    btn.type = 'button';
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', nav.id);
    btn.setAttribute('aria-label', 'Menu');
    btn.innerHTML = '<i></i><i></i><i></i>';
    top.insertBefore(btn, nav);
    const set = open => { top.classList.toggle('open', open); btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(!top.classList.contains('open')));
    nav.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }
}
