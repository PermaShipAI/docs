// PermaShip.ai — Shared Nav + Footer (docs.permaship.ai variant)
(function () {
  const currentPage = document.body.dataset.page || '';
  // Detect if we're in a subdirectory (e.g., docs/) and prefix paths accordingly
  const inSubdir = /\/docs\//.test(location.pathname);
  const base = inSubdir ? '../' : '';
  // Main site base URL for pages that only exist on permaship.ai
  const site = 'https://permaship.ai/';

  function navLink(href, label, page) {
    const isActive = currentPage === page;
    const cls = isActive
      ? 'nav-link nav-link--active'
      : 'nav-link';
    return `<a href="${href}" class="${cls}">${label}</a>`;
  }

  function renderNav() {
    const el = document.getElementById('nav-placeholder');
    if (!el) return;
    el.innerHTML = `
    <nav class="site-nav" id="site-nav">
      <div class="site-nav__inner">
        <!-- Logo -->
        <a href="${site}" class="site-nav__logo">
          <img src="${base}images/brand/logos/container-checkmark.png" alt="PermaShip logo">
          <span>PermaShip<span class="site-nav__logo-tld">.ai</span></span>
        </a>

        <!-- Desktop links -->
        <div class="site-nav__links">
          ${navLink(site + 'product', 'Product', 'product')}
          <div class="nav-dropdown">
            <button class="nav-link nav-dropdown__trigger" aria-expanded="false">For Teams <svg class="nav-dropdown__chevron" width="10" height="6" viewBox="0 0 10 6" fill="none"><path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
            <div class="nav-dropdown__menu">
              <a href="${site}for-startups" class="nav-dropdown__item">Startups</a>
              <a href="${site}for-scaling-teams" class="nav-dropdown__item">Growth</a>
              <a href="${site}for-dev-shops" class="nav-dropdown__item">Agencies</a>
            </div>
          </div>
          ${navLink(site + 'why-permaship', 'Why Permaship', 'why')}
          ${navLink(site + 'pricing', 'Pricing', 'pricing')}
          ${navLink(base + 'docs/index.html', 'Docs', 'docs')}
        </div>

        <!-- Right side: auth + CTA -->
        <div class="site-nav__actions">
          <a href="https://control.permaship.ai/login" class="nav-btn nav-btn--outline">Log In</a>
          <a href="${site}pricing" class="nav-btn nav-btn--fill">Sign Up</a>
          <button id="hamburger-btn" class="site-nav__hamburger" aria-label="Toggle menu" aria-expanded="false">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" viewBox="0 0 24 24">
              <line x1="4" y1="6" x2="20" y2="6" class="hamburger-line hamburger-line-top"/>
              <line x1="4" y1="12" x2="20" y2="12" class="hamburger-line hamburger-line-mid"/>
              <line x1="4" y1="18" x2="20" y2="18" class="hamburger-line hamburger-line-bot"/>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      <div id="mobile-menu" class="site-nav__mobile hidden">
        <div class="site-nav__mobile-inner">
          ${navLink(site + 'product', 'Product', 'product')}
          <a href="${site}for-startups" class="nav-link">For Startups</a>
          <a href="${site}for-scaling-teams" class="nav-link">For Scaling Teams</a>
          <a href="${site}for-dev-shops" class="nav-link">For Dev Agencies</a>
          ${navLink(site + 'why-permaship', 'Why Permaship', 'why')}
          ${navLink(site + 'pricing', 'Pricing', 'pricing')}
          ${navLink(base + 'docs/index.html', 'Docs', 'docs')}
          <a href="https://control.permaship.ai/login" class="nav-link">Log In</a>
          <a href="${site}pricing" class="nav-btn nav-btn--fill" style="margin-top:8px;text-align:center;">Sign Up</a>
        </div>
      </div>
    </nav>
    <!-- Spacer for fixed nav -->
    <div style="height:64px;"></div>`;

    // Hamburger toggle with close behaviors
    const btn = document.getElementById('hamburger-btn');
    const menu = document.getElementById('mobile-menu');
    if (btn && menu) {
      function openMenu() {
        menu.classList.remove('hidden');
        btn.classList.add('menu-open');
        btn.setAttribute('aria-expanded', 'true');
      }
      function closeMenu() {
        menu.classList.add('hidden');
        btn.classList.remove('menu-open');
        btn.setAttribute('aria-expanded', 'false');
      }
      function isMenuOpen() {
        return !menu.classList.contains('hidden');
      }

      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        isMenuOpen() ? closeMenu() : openMenu();
      });

      // Close on nav link click
      menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => closeMenu());
      });

      // Close on outside click
      document.addEventListener('click', (e) => {
        if (isMenuOpen() && !menu.contains(e.target) && !btn.contains(e.target)) {
          closeMenu();
        }
      });

      // Close on Escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isMenuOpen()) {
          closeMenu();
          btn.focus();
        }
      });
    }
  }

  function renderFooter() {
    const el = document.getElementById('footer-placeholder');
    if (!el) return;
    el.innerHTML = `
    <footer class="site-footer">
      <div class="site-footer__main">
        <div class="site-footer__inner">
          <!-- About + Social -->
          <div class="site-footer__about">
            <h4 class="site-footer__heading">About the company</h4>
            <p class="site-footer__text">PermaShip is an autonomous engineering platform governed by Nexus. Always running, always improving your codebase, at whatever autonomy level you set.</p>
            <div class="site-footer__social">
              <a href="https://www.linkedin.com/company/permaship" aria-label="LinkedIn" class="site-footer__social-link">
                <svg viewBox="0 0 448 512" fill="currentColor" width="20" height="20"><path d="M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z"/></svg>
              </a>
              <a href="https://discord.gg/EvTV3pDt" aria-label="Discord" class="site-footer__social-link">
                <svg viewBox="0 0 448 512" fill="currentColor" width="20" height="20"><path d="M297.216 243.2c0 15.616-11.52 28.416-26.112 28.416-14.336 0-26.112-12.8-26.112-28.416s11.52-28.416 26.112-28.416c14.592 0 26.112 12.8 26.112 28.416zm-119.552-28.416c-14.592 0-26.112 12.8-26.112 28.416s11.776 28.416 26.112 28.416c14.592 0 26.112-12.8 26.112-28.416.256-15.616-11.52-28.416-26.112-28.416zM448 52.736V512c-64.494-56.994-43.868-38.128-118.784-107.776l13.568 47.36H52.48C23.552 451.584 0 428.032 0 398.848V52.736C0 23.552 23.552 0 52.48 0h343.04C424.448 0 448 23.552 448 52.736zm-72.96 242.688c0-82.432-36.864-149.248-36.864-149.248-36.864-27.648-71.936-26.88-71.936-26.88l-3.584 4.096c43.52 13.312 63.744 32.512 63.744 32.512-60.811-33.329-132.244-33.335-191.232-7.424-9.472 4.352-15.104 7.424-15.104 7.424s21.248-20.224 67.328-33.536l-2.56-3.072s-35.072-.768-71.936 26.88c0 0-36.864 66.816-36.864 149.248 0 0 21.504 37.12 78.08 38.912 0 0 9.472-11.52 17.152-21.248-32.512-9.728-44.8-30.208-44.8-30.208 3.766 2.636 9.976 6.053 10.496 6.4 43.21 24.198 104.588 32.126 159.744 8.96 8.96-3.328 18.944-8.192 29.44-15.104 0 0-12.8 20.992-46.336 30.464 7.68 9.728 16.896 20.736 16.896 20.736 56.576-1.792 78.336-38.912 78.336-38.912z"/></svg>
              </a>
              <a href="https://x.com/permaship" target="_blank" aria-label="X / Twitter" class="site-footer__social-link">
                <svg viewBox="0 0 512 512" fill="currentColor" width="18" height="18"><path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8l164.9-188.5L26.8 48h145.6l100.5 132.9L389.2 48zm-24.8 373.8h39.1L151.1 88h-42l255.3 333.8z"/></svg>
              </a>
            </div>
          </div>

          <!-- Nav columns -->
          <div class="site-footer__nav">
            <div class="site-footer__col">
              <ul>
                <li><a href="${site}product">Product Overview</a></li>
                <li><a href="${site}for-startups">For Startups</a></li>
                <li><a href="${site}for-scaling-teams">For Scaling Teams</a></li>
                <li><a href="${site}for-dev-shops">For Dev Agencies</a></li>
              </ul>
            </div>
            <div class="site-footer__col">
              <ul>
                <li><a href="${site}why-permaship">Why Permaship</a></li>
                <li><a href="${base}docs/index.html">Documentation</a></li>
              </ul>
            </div>
            <div class="site-footer__col">
              <ul>
                <li><a href="${site}contact-us">Contact us</a></li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="site-footer__bottom">
        <div class="site-footer__inner">
          <p class="site-footer__copyright">Copyright &copy; ${new Date().getFullYear()} Permaship, Inc.</p>
          <div class="site-footer__legal">
            <a href="${base}terms-of-service.html">Terms</a>
            <a href="${base}privacy-policy.html">Privacy</a>
            <a href="#" id="cookie-preferences-link">Cookie preferences</a>
          </div>
        </div>
      </div>
    </footer>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderNav();
    renderFooter();
  });
})();
