(function () {
  'use strict';

  // ── Helpers ────────────────────────────────────────────────────────────────

  function mountHTML(id, html) {
    const host = document.getElementById(id);
    if (host) host.innerHTML = html;
  }

  function append(id, html) {
    const host = document.getElementById(id);
    if (host) host.insertAdjacentHTML('beforeend', html);
  }

  // ── Shared: Nav ───────────────────────────────────────────────────────────

  function renderNav(data) {
    const nav = document.getElementById('nav-mount');
    if (!nav) return;
    const current = window.location.pathname.split('/').pop() || 'index.html';
    const linksHTML = data.links.map(l => `
      <a class="nav__link${l.href === current ? ' nav__link--active' : ''}" href="${l.href}">${l.label}</a>`
    ).join('');
    nav.innerHTML = `
      <div class="nav__inner container">
        <a class="nav__logo" href="index.html"><span class="nav__logo-mark">M</span>${data.logo}</a>
        <div class="nav__links">${linksHTML}</div>
        <div class="nav__actions">
          <a class="btn btn--ghost" href="signin.html">${data.ctaSecondary}</a>
          <a class="btn btn--primary" href="#">${data.ctaPrimary}</a>
        </div>
        <button class="nav__hamburger" id="nav-hamburger" aria-label="Toggle menu">
          <span></span><span></span><span></span>
        </button>
      </div>`;
    document.getElementById('nav-hamburger')?.addEventListener('click', () => nav.classList.toggle('nav--open'));
  }

  // ── Shared: Footer ────────────────────────────────────────────────────────

  function renderFooter(data) {
    const linksHTML = data.links.map(l => `<a class="footer__link" href="${l.href}">${l.label}</a>`).join('');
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

  // ── Shared: Page hero ─────────────────────────────────────────────────────

  function renderPageHero(hero) {
    mountHTML('page-hero-mount', `
      <div class="page-hero">
        <span class="hero__badge"><span class="badge__dot"></span>${hero.badge}</span>
        <h1 class="page-hero__headline">${hero.headline}</h1>
        <p class="page-hero__subtext">${hero.subtext}</p>
      </div>`);
  }

  // ── Shared: Scroll reveal ─────────────────────────────────────────────────

  function initScrollReveal() {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); obs.unobserve(e.target); }
      }),
      { threshold: 0.08 }
    );
    document.querySelectorAll('.reveal').forEach(n => obs.observe(n));
  }

  // ── Page: Product ─────────────────────────────────────────────────────────

  function renderProduct(data) {
    const categoriesHTML = data.categories.map(cat => {
      const featuresHTML = cat.features.map(f => `
        <div class="feat-item reveal">
          <div class="feat-item__icon" style="color:${cat.color}">${f.icon}</div>
          <h3 class="feat-item__name">${f.name}</h3>
          <p class="feat-item__desc">${f.desc}</p>
          <div class="feat-item__tags">${f.tags.map(t => `<span class="feat-tag">${t}</span>`).join('')}</div>
        </div>`).join('');
      return `
        <div class="feat-category section">
          <div class="container">
            <div class="feat-category__hdr reveal">
              <span class="feat-category__icon" style="color:${cat.color};border-color:${cat.color}20;background:${cat.color}10">${cat.icon}</span>
              <div>
                <h2 class="feat-category__name">${cat.name}</h2>
                <p class="feat-category__tagline">${cat.tagline}</p>
              </div>
            </div>
            <div class="feat-grid">${featuresHTML}</div>
          </div>
        </div>`;
    }).join('');

    const dbHTML = data.integrations.databases
      .map(d => `<span class="db-pill">${d}</span>`).join('');

    mountHTML('page-content-mount', `
      ${categoriesHTML}
      <section class="integrations-section section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">${data.integrations.headline}</h2>
            <p class="section__subtext">${data.integrations.subtext}</p>
          </div>
          <div class="db-pills reveal">${dbHTML}</div>
        </div>
      </section>`);
  }

  // ── Page: Pricing ─────────────────────────────────────────────────────────

  function renderPricingPage(data) {
    const tiersHTML = data.tiers.map(t => {
      const featsHTML = t.features.map(f =>
        `<li class="tier__feat"><span class="tier__check">✓</span>${f}</li>`).join('');
      const badgeHTML = t.badge ? `<span class="tier__badge">${t.badge}</span>` : '';
      return `
        <div class="tier-card${t.highlight ? ' tier-card--highlight' : ''} reveal">
          ${badgeHTML}
          <div class="tier__name">${t.name}</div>
          <div class="tier__price">
            <span class="tier__amount">${t.price}</span>
            <span class="tier__period">${t.period}</span>
          </div>
          <p class="tier__desc">${t.description}</p>
          <a class="btn ${t.highlight ? 'btn--primary' : 'btn--outline'} tier__cta" href="#">${t.cta}</a>
          <ul class="tier__feats">${featsHTML}</ul>
        </div>`;
    }).join('');

    const faqHTML = data.faq.map(item => `
      <div class="faq-item reveal">
        <div class="faq-q">${item.q}</div>
        <div class="faq-a">${item.a}</div>
      </div>`).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="tiers-grid">${tiersHTML}</div>
        </div>
      </section>
      <section class="section faq-section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">Frequently asked questions</h2>
          </div>
          <div class="faq-grid">${faqHTML}</div>
        </div>
      </section>`);
  }

  // ── Page: Use Cases ───────────────────────────────────────────────────────

  function renderUseCases(data) {
    const industriesHTML = data.industries.map((ind, i) => {
      const metricsHTML = ind.metrics.map(m => `
        <div class="ind-metric">
          <span class="ind-metric__val" style="color:${ind.accentColor}">${m.value}</span>
          <span class="ind-metric__label">${m.label}</span>
        </div>`).join('');

      const useCasesHTML = ind.useCases.map(u =>
        `<li class="ind-uc"><span style="color:${ind.accentColor}">▸</span> ${u}</li>`).join('');

      return `
        <div class="ind-card reveal" style="--accent:${ind.accentColor}">
          <div class="ind-card__left">
            <div class="ind-card__icon-wrap" style="background:${ind.accentColor}18;border-color:${ind.accentColor}30">
              <span class="ind-card__icon" style="color:${ind.accentColor}">${ind.icon}</span>
            </div>
            <div class="ind-tag" style="background:${ind.accentColor}18;color:${ind.accentColor}">${ind.name}</div>
            <h2 class="ind-card__headline">${ind.tagline}</h2>
            <p class="ind-card__desc">${ind.description}</p>
            <div class="ind-metrics">${metricsHTML}</div>
          </div>
          <div class="ind-card__right">
            <div class="ind-uc-box">
              <div class="ind-uc-title">Common use cases</div>
              <ul class="ind-uc-list">${useCasesHTML}</ul>
            </div>
            <blockquote class="ind-testimonial" style="border-color:${ind.accentColor}40">
              <p class="ind-testimonial__quote">"${ind.testimonial.quote}"</p>
              <footer class="ind-testimonial__footer">
                <span class="ind-testimonial__initial" style="background:${ind.accentColor}">${ind.testimonial.initial}</span>
                <div>
                  <div class="ind-testimonial__author">${ind.testimonial.author}</div>
                  <div class="ind-testimonial__role">${ind.testimonial.role}</div>
                </div>
              </footer>
            </blockquote>
          </div>
        </div>`;
    }).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="ind-cards">${industriesHTML}</div>
        </div>
      </section>`);
  }

  // ── Page: Customers ───────────────────────────────────────────────────────

  function renderCustomers(data) {
    const statsHTML = data.stats.map(s => `
      <div class="cust-stat reveal">
        <span class="cust-stat__val">${s.value}</span>
        <span class="cust-stat__label">${s.label}</span>
      </div>`).join('');

    const logosHTML = data.logos.map(l =>
      `<span class="logo-pill">${l}</span>`).join('');

    const testimonialsHTML = data.testimonials.map(t => `
      <div class="testi-card reveal">
        <p class="testi-card__quote">"${t.quote}"</p>
        <footer class="testi-card__footer">
          <span class="testi-card__initial" style="background:${t.color}">${t.initial}</span>
          <div>
            <div class="testi-card__author">${t.author}</div>
            <div class="testi-card__role">${t.role} · ${t.company}</div>
          </div>
        </footer>
      </div>`).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="cust-stats">${statsHTML}</div>
        </div>
      </section>
      <section class="section logo-section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">Companies that run on Metabase</h2>
          </div>
          <div class="logo-wall reveal">${logosHTML}</div>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">What our customers say</h2>
          </div>
          <div class="testi-grid">${testimonialsHTML}</div>
        </div>
      </section>`);
  }

  // ── Page: About ───────────────────────────────────────────────────────────

  function renderAbout(data) {
    const parasHTML = data.story.paragraphs.map(p => `<p class="story__para">${p}</p>`).join('');

    const valuesHTML = data.values.map(v => `
      <div class="value-card reveal">
        <div class="value-card__icon">${v.icon}</div>
        <h3 class="value-card__title">${v.title}</h3>
        <p class="value-card__desc">${v.desc}</p>
      </div>`).join('');

    const teamStatsHTML = data.teamStats.map(s => `
      <div class="team-stat reveal">
        <span class="team-stat__val">${s.value}</span>
        <span class="team-stat__label">${s.label}</span>
      </div>`).join('');

    const investorsHTML = data.investors.names
      .map(n => `<span class="investor-pill">${n}</span>`).join('');

    mountHTML('page-content-mount', `
      <section class="section story-section">
        <div class="container">
          <div class="story-layout">
            <div class="story-left reveal">
              <h2 class="section__headline">${data.story.headline}</h2>
              ${parasHTML}
            </div>
            <div class="story-right reveal">
              <div class="story-card">
                <div class="story-card__year">2014</div>
                <div class="story-card__label">Founded in San Francisco</div>
                <div class="story-card__divider"></div>
                <div class="story-card__stat">37k+ ★</div>
                <div class="story-card__label">GitHub stars</div>
                <div class="story-card__divider"></div>
                <div class="story-card__stat">57,000+</div>
                <div class="story-card__label">Companies worldwide</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="section values-section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">Our values</h2>
            <p class="section__subtext">The principles that guide every decision we make.</p>
          </div>
          <div class="values-grid">${valuesHTML}</div>
        </div>
      </section>
      <section class="section team-section">
        <div class="container">
          <div class="team-stats">${teamStatsHTML}</div>
          <div class="investors-row reveal">
            <span class="investors-label">${data.investors.headline}</span>
            <div class="investors-pills">${investorsHTML}</div>
          </div>
        </div>
      </section>`);
  }

  // ── Page: Cloud ───────────────────────────────────────────────────────────

  function renderCloud(data) {
    const benefitsHTML = data.benefits.map(b => `
      <div class="benefit-card reveal">
        <div class="benefit-card__icon" style="background:${b.color}15;color:${b.color};border-color:${b.color}25">${b.icon}</div>
        <h3 class="benefit-card__title">${b.title}</h3>
        <p class="benefit-card__desc">${b.desc}</p>
      </div>`).join('');

    const rowsHTML = data.comparison.rows.map(r => `
      <tr class="cmp-row">
        <td class="cmp-feat">${r.feature}</td>
        <td class="cmp-cloud"><span class="cmp-yes">${r.cloud}</span></td>
        <td class="cmp-self">${r.self}</td>
      </tr>`).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">Why choose Cloud?</h2>
            <p class="section__subtext">Everything you love about Metabase, without the infrastructure burden.</p>
          </div>
          <div class="benefits-grid">${benefitsHTML}</div>
        </div>
      </section>
      <section class="section cmp-section">
        <div class="container">
          <div class="section__header reveal">
            <h2 class="section__headline">${data.comparison.headline}</h2>
            <p class="section__subtext">${data.comparison.subtext}</p>
          </div>
          <div class="cmp-table-wrap reveal">
            <table class="cmp-table">
              <thead>
                <tr>
                  <th></th>
                  <th class="cmp-th cmp-th--cloud"><span class="nav__logo-mark" style="font-size:.75rem">M</span> Cloud</th>
                  <th class="cmp-th">Self-hosted</th>
                </tr>
              </thead>
              <tbody>${rowsHTML}</tbody>
            </table>
          </div>
        </div>
      </section>
      <section class="section cloud-cta-section">
        <div class="container">
          <div class="cloud-cta-card reveal">
            <h2 class="cloud-cta__headline">${data.cta.headline}</h2>
            <p class="cloud-cta__sub">${data.cta.subtext}</p>
            <a class="btn btn--primary btn--lg" href="#">${data.cta.btn}</a>
          </div>
        </div>
      </section>`);
  }

  // ── Page: Blog ────────────────────────────────────────────────────────────

  function renderBlog(data) {
    const f = data.featured;
    const postsHTML = data.posts.map(p => `
      <article class="blog-card reveal">
        <div class="blog-card__top">
          <span class="post-tag" style="background:${p.tagColor}18;color:${p.tagColor}">${p.tag}</span>
          <span class="post-date">${p.date}</span>
        </div>
        <h3 class="blog-card__title">${p.title}</h3>
        <p class="blog-card__excerpt">${p.excerpt}</p>
        <div class="blog-card__footer">
          <span class="post-author">${p.author}</span>
          <span class="post-read">${p.readTime}</span>
        </div>
      </article>`).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <article class="featured-post reveal">
            <div class="featured-post__meta">
              <span class="post-tag" style="background:${f.tagColor}20;color:${f.tagColor}">${f.tag}</span>
              <span class="post-date">${f.date}</span>
              <span class="post-read">${f.readTime}</span>
            </div>
            <h2 class="featured-post__title">${f.title}</h2>
            <p class="featured-post__excerpt">${f.excerpt}</p>
            <div class="featured-post__footer">
              <span class="post-author">${f.author}</span>
              <a class="btn btn--outline btn--sm" href="#">Read post →</a>
            </div>
          </article>
          <div class="blog-grid">${postsHTML}</div>
        </div>
      </section>
      <section class="section newsletter-section">
        <div class="container">
          <div class="newsletter-card reveal">
            <div class="newsletter-card__left">
              <h2 class="newsletter__headline">${data.newsletter.headline}</h2>
              <p class="newsletter__sub">${data.newsletter.subtext}</p>
            </div>
            <div class="newsletter-card__right">
              <div class="newsletter-form">
                <input class="newsletter-input" type="email" placeholder="${data.newsletter.placeholder}" aria-label="Email address">
                <button class="btn btn--primary">${data.newsletter.btn}</button>
              </div>
            </div>
          </div>
        </div>
      </section>`);
  }

  // ── Page: Docs ────────────────────────────────────────────────────────────

  function renderDocs(data) {
    const catsHTML = data.categories.map(cat => {
      const linksHTML = cat.links.map(l =>
        `<a class="docs-link" href="${l.href}">${l.label} →</a>`).join('');
      return `
        <div class="docs-cat reveal">
          <div class="docs-cat__icon">${cat.icon}</div>
          <h3 class="docs-cat__title">${cat.title}</h3>
          <p class="docs-cat__desc">${cat.desc}</p>
          <div class="docs-cat__links">${linksHTML}</div>
        </div>`;
    }).join('');

    const quickHTML = data.quickLinks.map(l => `
      <a class="quick-link" href="${l.href}">
        <span class="quick-link__icon">${l.icon}</span>
        <span>${l.label}</span>
      </a>`).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="docs-search-wrap reveal">
            <span class="docs-search__icon">⊕</span>
            <input class="docs-search-input" type="text" placeholder="${data.search.placeholder}" aria-label="Search docs">
            <kbd class="docs-search__kbd">⌘ K</kbd>
          </div>
          <div class="quick-links-row reveal">${quickHTML}</div>
          <div class="docs-cats-grid">${catsHTML}</div>
        </div>
      </section>`);
  }

  // ── Page: Contact ─────────────────────────────────────────────────────────

  function renderContact(data) {
    const optionsHTML = data.options.map(o => `
      <div class="contact-card reveal">
        <div class="contact-card__icon-wrap" style="background:${o.color}15;border-color:${o.color}25">
          <span style="color:${o.color};font-size:1.4rem">${o.icon}</span>
        </div>
        <h3 class="contact-card__title">${o.title}</h3>
        <p class="contact-card__desc">${o.desc}</p>
        <a class="btn btn--outline contact-card__cta" href="#">${o.cta}</a>
        <div class="contact-card__detail">${o.detail}</div>
      </div>`).join('');

    const fieldsHTML = data.form.fields.map(f => {
      const input = f.type === 'textarea'
        ? `<textarea id="${f.id}" class="form-input form-textarea" placeholder="${f.placeholder}" rows="5" aria-label="${f.label}"></textarea>`
        : `<input id="${f.id}" class="form-input" type="${f.type}" placeholder="${f.placeholder}" aria-label="${f.label}">`;
      return `
        <div class="form-field${f.half ? ' form-field--half' : ''}">
          <label class="form-label" for="${f.id}">${f.label}</label>
          ${input}
        </div>`;
    }).join('');

    mountHTML('page-content-mount', `
      <section class="section">
        <div class="container">
          <div class="contact-options">${optionsHTML}</div>
        </div>
      </section>
      <section class="section contact-form-section">
        <div class="container">
          <div class="contact-form-layout">
            <div class="contact-form-card reveal">
              <h2 class="contact-form__headline">${data.form.headline}</h2>
              <p class="contact-form__sub">${data.form.subtext}</p>
              <div class="form-fields">${fieldsHTML}</div>
              <div class="form-footer">
                <button class="btn btn--primary btn--lg">${data.form.btn}</button>
                <span class="form-note">${data.form.note}</span>
              </div>
            </div>
            <div class="contact-info-panel reveal">
              <div class="contact-info-card">
                <div class="contact-info__icon">◈</div>
                <h3>San Francisco, CA</h3>
                <p>Our headquarters — but we're a fully remote team across 30+ countries.</p>
              </div>
              <div class="contact-info-card">
                <div class="contact-info__icon">◉</div>
                <h3>Open Source</h3>
                <p>File issues and contribute on GitHub. We're active and responsive.</p>
              </div>
              <div class="contact-info-card">
                <div class="contact-info__icon">⬡</div>
                <h3>Community Forum</h3>
                <p>10,000+ members helping each other. Answers usually within hours.</p>
              </div>
            </div>
          </div>
        </div>
      </section>`);
  }

  // ── Page: Sign In ─────────────────────────────────────────────────────────

  function renderSignin(data) {
    const trustHTML = data.left.trustItems.map(item => `
      <div class="si-trust-item">
        <span class="si-trust-icon">${item.icon}</span>
        <span class="si-trust-text">${item.text}</span>
      </div>`).join('');

    mountHTML('signin-left-mount', `
      <a class="si-logo" href="${data.left.logoHref}">
        <span class="nav__logo-mark">M</span>
        <span>Metabase</span>
      </a>
      <div class="si-left-body">
        <h1 class="si-headline">${data.left.headline}</h1>
        <p class="si-subtext">${data.left.subtext}</p>
        <div class="si-trust">${trustHTML}</div>
      </div>
      <div class="si-left-footer">${data.left.footerNote}</div>`);

    const fieldsHTML = data.form.fields.map(f => `
      <div class="form-field">
        <label class="form-label" for="${f.id}">${f.label}</label>
        <input id="${f.id}" class="form-input" type="${f.type}"
          placeholder="${f.placeholder}" autocomplete="${f.autocomplete}"
          aria-label="${f.label}">
      </div>`).join('');

    mountHTML('signin-right-mount', `
      <div class="si-form-card">
        <div class="si-form-hdr">
          <h2 class="si-form-headline">${data.form.headline}</h2>
          <p class="si-form-sub">
            ${data.form.subtext}
            <a class="si-form-sub__link" href="${data.form.subLinkHref}">${data.form.subLinkLabel}</a>
          </p>
        </div>

        <div class="si-oauth">
          <button class="si-oauth-btn si-oauth-btn--google" type="button">
            <span class="si-oauth-icon">
              <span class="google-g">G</span>
            </span>
            ${data.form.googleBtn}
          </button>
          <button class="si-oauth-btn si-oauth-btn--github" type="button">
            <span class="si-oauth-icon si-oauth-icon--github">
              <span class="github-icon">◈</span>
            </span>
            ${data.form.githubBtn}
          </button>
        </div>

        <div class="si-divider">
          <span class="si-divider__line"></span>
          <span class="si-divider__text">${data.form.divider}</span>
          <span class="si-divider__line"></span>
        </div>

        <form class="si-form" novalidate>
          ${fieldsHTML}
          <div class="si-form-row">
            <label class="si-remember">
              <input type="checkbox" class="si-checkbox">
              <span>${data.form.rememberLabel}</span>
            </label>
            <a class="si-forgot" href="${data.form.forgotHref}">${data.form.forgotLabel}</a>
          </div>
          <button class="btn btn--primary si-submit" type="submit">${data.form.submitBtn}</button>
        </form>

        <p class="si-terms">
          ${data.form.terms}
          <a href="#">${data.form.termsLink}</a> and
          <a href="#">${data.form.privacyLink}</a>.
        </p>
      </div>`);
  }

  // ── Boot ──────────────────────────────────────────────────────────────────

  document.addEventListener('DOMContentLoaded', function () {
    const page = document.body.dataset.page;
    const c  = window.siteContent;
    const pd = window.pagesData;
    if (!c || !pd) return;

    const pageData = pd[page];
    if (pageData?.meta) {
      document.title = pageData.meta.title;
      document.querySelector('meta[name="description"]')?.setAttribute('content', pageData.meta.description);
    }

    // Sign-in is a standalone full-screen layout — skip nav/hero/footer
    if (page === 'signin') {
      renderSignin(pageData);
      Router.init();
      return;
    }

    renderNav(c.nav);
    renderFooter(c.footer);

    if (pageData?.hero) renderPageHero(pageData.hero);

    switch (page) {
      case 'product':    renderProduct(pageData);     break;
      case 'pricing':    renderPricingPage(pageData); break;
      case 'use-cases':  renderUseCases(pageData);    break;
      case 'customers':  renderCustomers(pageData);   break;
      case 'about':      renderAbout(pageData);       break;
      case 'cloud':      renderCloud(pageData);       break;
      case 'blog':       renderBlog(pageData);        break;
      case 'docs':       renderDocs(pageData);        break;
      case 'contact':    renderContact(pageData);     break;
    }

    Router.init();
    initScrollReveal();
  });
})();
