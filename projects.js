(() => {
  const panel = document.querySelector('[data-project-filters]');
  if (!panel) return;
  const cards = [...document.querySelectorAll('[data-project-cards] [data-category]')];
  const buttons = [...panel.querySelectorAll('button[data-filter]')];
  const status = panel.querySelector('[data-filter-status]');
  const fa = document.documentElement.lang === 'fa';
  const format = new Intl.NumberFormat(fa ? 'fa' : 'en');
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const current = button.dataset.filter;
      let shown = 0;
      for (const card of cards) {
        card.hidden = current !== 'all' && card.dataset.category !== current;
        if (!card.hidden) shown++;
      }
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      if (status) status.textContent = fa ? `تعداد پروژه‌های نمایش‌داده‌شده: ${format.format(shown)}` : `${shown} ${shown === 1 ? 'project' : 'projects'} shown.`;
    });
  }
  panel.hidden = false;
})();