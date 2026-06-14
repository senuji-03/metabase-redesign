(function () {
  'use strict';

  // ── Helpers ────────────────────────────────────────────────────────────────

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html !== undefined) e.innerHTML = html;
    return e;
  }

  function mount(id, node) {
    const host = document.getElementById(id);
    if (host) host.appendChild(node);
  }

  function mountHTML(id, html) {
    const host = document.getElementById(id);
    if (host) host.innerHTML = html;
  }

  // ── Nav ────────────────────────────────────────────────────────────────────

  function renderNav(data) {
    const nav = document.getElementById('nav-mount');
    if (!nav) return;

    const linksHTML = data.links
      .map(l => `<a class="nav__link" href="${l.href}">${l.label}</a>`)
      .join('');

    nav.innerHTML = `
      <div class="nav__inner container">
        <a class="nav__logo" href="#"><span class="nav__logo-mark">M</span>${data.logo}</a>
        <div class="nav__links">${linksHTML}</div>
        <div class="nav__actions">
          <a class="btn btn--ghost" href="signin.html">${data.ctaSecondary}</a>
          <a class="btn btn--primary" href="#">${data.ctaPrimary}</a>
        </div>
        <button class="nav__hamburger" id="nav-hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>`;

    document.getElementById('nav-hamburger')?.addEventListener('click', function () {
      nav.classList.toggle('nav--open');
    });
  }

  // ── Hero text ──────────────────────────────────────────────────────────────

  function renderHeroText(data) {
    const statsHTML = data.stats
      .map(s => `
        <div class="hero__stat">
          <span class="hero__stat-value">${s.value}</span>
          <span class="hero__stat-label">${s.label}</span>
        </div>`)
      .join('');

    mountHTML('hero-text-mount', `
      <div class="hero__badge"><span class="badge__dot"></span>${data.badge}</div>
      <h1 class="hero__headline">
        ${data.headlineLine1}<br>
        <em class="hero__accent">${data.headlineAccent}</em>
      </h1>
      <p class="hero__subtext">${data.subtext}</p>
      <div class="hero__ctas">
        <a class="btn btn--hero-primary" href="#">${data.ctaPrimary}</a>
        <a class="btn btn--hero-secondary" href="#">
          <span class="btn__play">▶</span>${data.ctaSecondary}
        </a>
      </div>
      <div class="hero__stats">${statsHTML}</div>`);
  }

  // ── Dashboard mockup ───────────────────────────────────────────────────────

  function renderDashboard(db) {
    // chrome URL
    mountHTML('db-chrome-url', db.chromeUrl);

    // sidebar logo
    mountHTML('db-sidebar-logo', `<span class="db-logo-mark">${db.sidebarLogo}</span>`);

    // sidebar nav
    const navHTML = db.sidebarNav.map(item => `
      <div class="db-nav-item${item.active ? ' db-nav-item--active' : ''}">
        <span class="db-nav-icon">${item.icon}</span>
        <span class="db-nav-label">${item.label}</span>
      </div>`).join('');
    mountHTML('db-sidebar-nav', navHTML);

    // topbar
    mountHTML('db-topbar-title', db.topbarTitle);

    // KPIs
    const kpiHTML = db.kpis.map((k, i) => {
      const sparkBars = [40, 60, 50, 80, 70, 90].map(h =>
        `<span class="kpi-spark__bar" style="height:${h}%"></span>`).join('');
      return `
        <div class="db-kpi" style="--kpi-delay:${i * 0.12}s">
          <div class="db-kpi__top">
            <span class="db-kpi__value">${k.value}</span>
            <span class="db-kpi__trend ${k.up ? 'db-kpi__trend--up' : 'db-kpi__trend--down'}">
              ${k.up ? '▲' : '▼'} ${k.trend}
            </span>
          </div>
          <div class="db-kpi__label">${k.label}</div>
          <div class="db-kpi__spark">${sparkBars}</div>
        </div>`;
    }).join('');
    mountHTML('db-kpis', kpiHTML);

    // bar chart title
    mountHTML('db-bar-title', db.barChart.title);

    // bar chart bars
    const max = Math.max(...db.barChart.bars.map(b => b.value));
    const gridHTML = '<div class="db-bar-grid">' + '<div class="db-bar-gridline"></div>'.repeat(4) + '</div>';
    const barsHTML = db.barChart.bars.map((b, i) => `
      <div class="db-bar-col">
        <div class="db-bar" style="--bar-h:${(b.value / max) * 100}%;--bar-delay:${i * 0.07}s"></div>
        <span class="db-bar-label">${b.label}</span>
      </div>`).join('');
    mountHTML('db-bar-chart', gridHTML + barsHTML);

    // donut chart title
    mountHTML('db-donut-title', db.donutChart.title);

    // donut conic-gradient
    let cumulativePct = 0;
    const stops = db.donutChart.segments.map(seg => {
      const start = cumulativePct;
      cumulativePct += seg.value;
      return `${seg.color} ${start}% ${cumulativePct}%`;
    }).join(', ');
    const donutEl = document.querySelector('.db-donut');
    if (donutEl) donutEl.style.background = `conic-gradient(${stops})`;

    // donut legend
    const legendHTML = db.donutChart.segments.map(seg => `
      <div class="db-legend-item">
        <span class="db-legend-dot" style="background:${seg.color}"></span>
        <span class="db-legend-name">${seg.label}</span>
        <span class="db-legend-val">${seg.value}%</span>
      </div>`).join('');
    mountHTML('db-donut-legend', legendHTML);

    // table
    const thHTML = db.table.headers
      .map(h => `<th>${h}</th>`).join('');
    const rowsHTML = db.table.rows.map(row => {
      const cells = row.map((cell, ci) => {
        if (ci === row.length - 1) {
          const up = cell.startsWith('+');
          return `<td><span class="tbl-badge tbl-badge--${up ? 'up' : 'down'}">${cell}</span></td>`;
        }
        return `<td>${cell}</td>`;
      }).join('');
      return `<tr>${cells}</tr>`;
    }).join('');
    mountHTML('db-table', `<table><thead><tr>${thHTML}</tr></thead><tbody>${rowsHTML}</tbody></table>`);
  }

  // ── Features ───────────────────────────────────────────────────────────────

  function renderFeatures(data) {
    const cardsHTML = data.items.map(item => `
      <div class="feature-card">
        <div class="feature-card__icon">${item.icon}</div>
        <h3 class="feature-card__title">${item.title}</h3>
        <p class="feature-card__desc">${item.description}</p>
      </div>`).join('');

    mountHTML('features-mount', `
      <div class="section__header">
        <span class="section__badge">${data.section.badge}</span>
        <h2 class="section__headline">${data.section.headline}</h2>
        <p class="section__subtext">${data.section.subtext}</p>
      </div>
      <div class="features-grid">${cardsHTML}</div>`);
  }

  // ── Pricing ────────────────────────────────────────────────────────────────

  function renderPricing(data) {
    const plansHTML = data.plans.map(plan => {
      const featuresHTML = plan.features
        .map(f => `<li class="plan__feature"><span class="plan__check">✓</span>${f}</li>`)
        .join('');
      const badgeHTML = plan.badge
        ? `<span class="plan__badge">${plan.badge}</span>` : '';
      return `
        <div class="plan-card${plan.ctaStyle === 'primary' ? ' plan-card--featured' : ''}">
          ${badgeHTML}
          <div class="plan__name">${plan.name}</div>
          <div class="plan__price">
            <span class="plan__amount">${plan.price}</span>
            <span class="plan__period">${plan.period}</span>
          </div>
          <p class="plan__desc">${plan.description}</p>
          <a class="btn ${plan.ctaStyle === 'primary' ? 'btn--primary' : 'btn--outline'} plan__cta" href="#">
            ${plan.cta}
          </a>
          <ul class="plan__features">${featuresHTML}</ul>
        </div>`;
    }).join('');

    mountHTML('pricing-mount', `
      <div class="section__header">
        <span class="section__badge">${data.section.badge}</span>
        <h2 class="section__headline">${data.section.headline}</h2>
        <p class="section__subtext">${data.section.subtext}</p>
      </div>
      <div class="pricing-grid">${plansHTML}</div>`);
  }

  // ── Footer ────────────────────────────────────────────────────────────────

  function renderFooter(data) {
    const linksHTML = data.links
      .map(l => `<a class="footer__link" href="${l.href}">${l.label}</a>`)
      .join('');
    mountHTML('footer-mount', `
      <div class="footer__inner container">
        <div class="footer__brand">
          <span class="footer__logo"><span class="nav__logo-mark">M</span>${data.logo}</span>
          <p class="footer__tagline">${data.tagline}</p>
        </div>
        <div class="footer__bottom">
          <span class="footer__copy">${data.copyright}</span>
          <div class="footer__links">${linksHTML}</div>
        </div>
      </div>`);
  }

  // ── Intersection observer (fade-in on scroll) ──────────────────────────────

  function initScrollReveal() {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.feature-card, .plan-card, .section__header').forEach(n => obs.observe(n));
  }

  // ── Boot ──────────────────────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', function () {
    const c = window.siteContent;
    const f = window.featuresData;
    const p = window.pricingData;

    document.title = c.meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', c.meta.description);

    renderNav(c.nav);
    renderHeroText(c.hero);
    renderDashboard(c.dashboard);
    renderFeatures(f);
    renderPricing(p);
    renderFooter(c.footer);

    Router.init();
    initScrollReveal();
  });
})();
