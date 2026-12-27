/**
 * Portfolio UI interactions:
 * - Language switcher (EN / PT-BR)
 * - #EmTech artifact category filter
 */
(function () {
  const I18N = window.PORTFOLIO_I18N || {};
  const langButtons = document.querySelectorAll('.lang-btn');

      function applyLang(lang) {
        const dict = I18N[lang] || I18N.en;
        document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
        document.title = dict.doc_title;

        document.querySelectorAll('[data-i18n]').forEach((el) => {
          const key = el.getAttribute('data-i18n');
          if (dict[key] !== undefined) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-html]').forEach((el) => {
          const key = el.getAttribute('data-i18n-html');
          if (dict[key] !== undefined) el.innerHTML = dict[key];
        });

        langButtons.forEach((btn) => {
          const active = btn.getAttribute('data-lang') === lang;
          btn.classList.toggle('active', active);
          btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
      }

      langButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          applyLang(btn.getAttribute('data-lang'));
        });
      });

      // Artifact filters
      const filterButtons = document.querySelectorAll('.filter-btn');
      const cards = document.querySelectorAll('.artifact-card');

      filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
          const filter = btn.getAttribute('data-filter');

          filterButtons.forEach((b) => b.classList.remove('active'));
          btn.classList.add('active');

          cards.forEach((card) => {
            const category = card.getAttribute('data-category');
            card.hidden = !(filter === 'all' || category === filter);
          });
        });
      });
})();
