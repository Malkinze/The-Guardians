
document.addEventListener('DOMContentLoaded', () => {
  const menu = document.getElementById('menuBtn');
  const nav = document.getElementById('nav');

  if (menu && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menu.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-label', 'Open navigation');
    };

    menu.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', String(isOpen));
      menu.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });

    nav.querySelectorAll('a').forEach(link =>
      link.addEventListener('click', closeMenu)
    );

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 850) closeMenu();
    });
  }

  function filterCards(searchId, filterId, gridId) {
    const search = document.getElementById(searchId);
    const filter = document.getElementById(filterId);
    const grid = document.getElementById(gridId);

    if (!search || !filter || !grid) return;

    const query = search.value.trim().toLowerCase();
    const selected = filter.value.toLowerCase();

    grid.querySelectorAll(':scope > *').forEach(card => {
      const text = card.textContent.toLowerCase();

      card.hidden = !(
        (!query || text.includes(query)) &&
        (selected === 'all' || text.includes(selected))
      );
    });
  }

  [
    ['storeSearch', 'storeFilter', 'storeGrid'],
    ['codeSearch', 'codeFilter', 'codeGrid']
  ].forEach(([s, f, g]) => {
    const search = document.getElementById(s);
    const filter = document.getElementById(f);

    if (!search || !filter) return;

    search.addEventListener('input', () => filterCards(s, f, g));
    filter.addEventListener('change', () => filterCards(s, f, g));
  });
});
