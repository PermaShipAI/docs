// PermaShip.ai — Docs Section Navigation, TOC, Breadcrumbs, Prev/Next
(function () {
  'use strict';

  var DOC_SECTIONS = [
    { slug: 'getting-started', title: 'Getting Started', href: 'getting-started.html' },
    { slug: 'tickets',         title: 'Tickets & Approvals', href: 'tickets.html' },
    { slug: 'integrations',    title: 'Integrations',        href: 'integrations.html' },
    { slug: 'repositories',    title: 'Repositories',        href: 'repositories.html' },
    { slug: 'automation',      title: 'Automation',          href: 'automation.html' },
    { slug: 'agents',          title: 'Agents',              href: 'agents.html' },
    { slug: 'api',             title: 'API',                 href: 'api.html' },
    { slug: 'settings',        title: 'Settings',            href: 'settings.html' },
    { slug: 'personas',        title: 'Personas',            href: 'personas.html' },
  ];

  /** Current section slug from <body data-doc-section="..."> */
  function currentSlug() {
    return (document.body.dataset.docSection || '').toLowerCase();
  }

  /** Find section object by slug */
  function findSection(slug) {
    for (var i = 0; i < DOC_SECTIONS.length; i++) {
      if (DOC_SECTIONS[i].slug === slug) return { index: i, section: DOC_SECTIONS[i] };
    }
    return null;
  }

  // ---------- Section Nav ----------

  function renderSectionNav() {
    var el = document.getElementById('docs-nav-placeholder');
    if (!el) return;

    var slug = currentSlug();

    var pills = DOC_SECTIONS.map(function (s) {
      var active = s.slug === slug ? ' active' : '';
      return '<a href="' + s.href + '" class="docs-section-pill' + active + '">' + s.title + '</a>';
    }).join('');

    el.innerHTML =
      '<div class="sticky top-16 z-40 bg-harbor-navy/95 backdrop-blur-sm border-b border-steel-gray/50">' +
        '<div class="max-w-7xl mx-auto">' +
          '<nav class="docs-section-nav" aria-label="Documentation sections">' +
            pills +
          '</nav>' +
        '</div>' +
      '</div>';
  }

  // ---------- Breadcrumb ----------

  function renderBreadcrumb() {
    var el = document.getElementById('docs-breadcrumb');
    if (!el) return;

    var slug = currentSlug();
    var match = findSection(slug);
    var title = match ? match.section.title : slug;

    el.innerHTML =
      '<nav class="docs-breadcrumb" aria-label="Breadcrumb">' +
        '<a href="index.html">Docs</a>' +
        '<span class="breadcrumb-separator" aria-hidden="true">/</span>' +
        '<span class="breadcrumb-current">' + title + '</span>' +
      '</nav>';
  }

  // ---------- Table of Contents ----------

  function collectHeadings() {
    var container = document.querySelector('.docs-content');
    if (!container) return [];

    var nodes = container.querySelectorAll('h2[id], h3[id]');
    var headings = [];
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      headings.push({
        id: node.id,
        text: node.textContent.trim(),
        level: node.tagName === 'H3' ? 3 : 2,
        el: node,
      });
    }
    return headings;
  }

  function buildTocLinks(headings) {
    return headings.map(function (h) {
      var indent = h.level === 3 ? ' data-level="3" class="docs-toc-link ml-3"' : ' class="docs-toc-link"';
      return '<a href="#' + h.id + '"' + indent + ' data-toc-id="' + h.id + '">' + h.text + '</a>';
    }).join('');
  }

  function renderTOC() {
    var headings = collectHeadings();
    if (headings.length === 0) return;

    var linksHtml = buildTocLinks(headings);

    // Desktop TOC
    var tocEl = document.getElementById('docs-toc');
    if (tocEl) {
      tocEl.innerHTML =
        '<nav class="docs-toc" aria-label="On this page">' +
          '<p class="docs-toc-title">On this page</p>' +
          linksHtml +
        '</nav>';
    }

    // Mobile TOC
    var mobileTocEl = document.getElementById('docs-mobile-toc');
    if (mobileTocEl) {
      mobileTocEl.innerHTML =
        '<div class="docs-mobile-toc">' +
          '<button class="docs-mobile-toc-btn" aria-expanded="false" aria-controls="docs-mobile-toc-list">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
              '<polyline points="6 9 12 15 18 9"></polyline>' +
            '</svg>' +
            'On this page' +
          '</button>' +
          '<div id="docs-mobile-toc-list" class="docs-mobile-toc-list">' +
            linksHtml +
          '</div>' +
        '</div>';

      // Toggle behavior
      var btn = mobileTocEl.querySelector('.docs-mobile-toc-btn');
      var list = mobileTocEl.querySelector('.docs-mobile-toc-list');
      if (btn && list) {
        btn.addEventListener('click', function () {
          var isOpen = list.classList.contains('open');
          list.classList.toggle('open');
          btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        });

        // Close when a link is clicked
        list.querySelectorAll('a').forEach(function (link) {
          link.addEventListener('click', function () {
            list.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          });
        });
      }
    }

    // Active tracking via IntersectionObserver
    initTocObserver(headings);
  }

  // ---------- Active TOC Tracking ----------

  function initTocObserver(headings) {
    if (!('IntersectionObserver' in window) || headings.length === 0) return;

    var tocLinks = document.querySelectorAll('[data-toc-id]');
    if (tocLinks.length === 0) return;

    function setActive(id) {
      for (var i = 0; i < tocLinks.length; i++) {
        var link = tocLinks[i];
        if (link.getAttribute('data-toc-id') === id) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    }

    // Track which headings are currently visible
    var visibleIds = {};

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var id = entry.target.id;
        if (entry.isIntersecting) {
          visibleIds[id] = true;
        } else {
          delete visibleIds[id];
        }
      });

      // Pick the first visible heading (in document order)
      for (var i = 0; i < headings.length; i++) {
        if (visibleIds[headings[i].id]) {
          setActive(headings[i].id);
          return;
        }
      }
    }, {
      rootMargin: '-80px 0px -60% 0px',
      threshold: 0,
    });

    headings.forEach(function (h) {
      observer.observe(h.el);
    });
  }

  // ---------- Prev / Next Navigation ----------

  function renderPrevNext() {
    var el = document.getElementById('docs-prev-next');
    if (!el) return;

    var slug = currentSlug();
    var match = findSection(slug);
    if (!match) return;

    var idx = match.index;
    var prev = idx > 0 ? DOC_SECTIONS[idx - 1] : null;
    var next = idx < DOC_SECTIONS.length - 1 ? DOC_SECTIONS[idx + 1] : null;

    if (!prev && !next) return;

    var html = '<nav class="docs-prev-next" aria-label="Previous and next pages">';

    if (prev) {
      html +=
        '<a href="' + prev.href + '" class="pn-prev">' +
          '<span class="pn-label">&larr; Previous</span>' +
          '<span class="pn-title">' + prev.title + '</span>' +
        '</a>';
    } else {
      html += '<span></span>';
    }

    if (next) {
      html +=
        '<a href="' + next.href + '" class="pn-next">' +
          '<span class="pn-label">Next &rarr;</span>' +
          '<span class="pn-title">' + next.title + '</span>' +
        '</a>';
    }

    html += '</nav>';
    el.innerHTML = html;
  }

  // ---------- Init ----------

  document.addEventListener('DOMContentLoaded', function () {
    renderSectionNav();
    renderBreadcrumb();
    renderTOC();
    renderPrevNext();
  });
})();
