/* PermaShip.ai — Interactive Illustrations */
(function () {
  'use strict';

  /* ── Feature 1: Lazy Video Loading ── */
  function initLazyVideos() {
    var wraps = document.querySelectorAll('.video-lazy-wrap');
    if (!wraps.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var wrap = entry.target;
        var video = wrap.querySelector('video');
        var source = video && video.querySelector('source[data-src]');
        if (!source) return;

        observer.unobserve(wrap);
        source.src = source.getAttribute('data-src');
        source.removeAttribute('data-src');
        video.preload = 'auto';
        video.load();

        video.addEventListener('canplay', function onCanPlay() {
          video.removeEventListener('canplay', onCanPlay);
          // Don't autoplay pipeline videos with launch overlay
          if (!wrap.closest('.pipeline-launch-wrap')) {
            video.play().catch(function () {});
          }
          var poster = wrap.querySelector('.video-poster');
          if (poster) {
            poster.classList.add('fade-out');
            setTimeout(function () { poster.remove(); }, 500);
          }
        });
      });
    }, { rootMargin: '200px' });

    wraps.forEach(function (wrap) { observer.observe(wrap); });
  }

  /* ── Feature 2: Mouse Parallax / 3D Tilt ── */
  function initParallax() {
    if (!window.matchMedia('(hover: hover)').matches) return;

    var containers = document.querySelectorAll('.video-parallax');
    containers.forEach(function (container) {
      var inner = container.querySelector('.video-lazy-wrap');
      if (!inner) return;

      container.addEventListener('mousemove', function (e) {
        var rect = container.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 to 0.5
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var rotateY = x * 8;   // ±4 deg
        var rotateX = -y * 8;
        inner.style.transform = 'rotateY(' + rotateY + 'deg) rotateX(' + rotateX + 'deg)';
        // Shift shadow opposite to tilt
        var shadowX = -rotateY * 1.5;
        var shadowY = rotateX * 1.5;
        inner.style.boxShadow = shadowX + 'px ' + shadowY + 'px 30px rgba(18,179,179,0.12)';
      });

      container.addEventListener('mouseleave', function () {
        inner.style.transform = 'rotateY(0deg) rotateX(0deg)';
        inner.style.boxShadow = '';
      });
    });
  }

  /* ── Feature 3: Hover Hotspots with Tooltips ── */
  function initHotspots() {
    var tooltip = document.createElement('div');
    tooltip.className = 'hotspot-tooltip above';
    tooltip.innerHTML = '<div class="hotspot-tooltip-label"></div><div class="hotspot-tooltip-desc"></div>';
    document.body.appendChild(tooltip);

    var labelEl = tooltip.querySelector('.hotspot-tooltip-label');
    var descEl = tooltip.querySelector('.hotspot-tooltip-desc');
    var activeHotspot = null;

    function showTooltip(btn) {
      var label = btn.getAttribute('data-label');
      var desc = btn.getAttribute('data-desc');
      labelEl.textContent = label;
      descEl.textContent = desc;
      descEl.style.display = desc ? '' : 'none';

      // Position relative to the hotspot
      var btnRect = btn.getBoundingClientRect();
      var wrap = btn.closest('.video-lazy-wrap');
      var wrapRect = wrap ? wrap.getBoundingClientRect() : { top: 0, height: 999 };

      // Decide above or below
      var relativeTop = (btnRect.top - wrapRect.top) / wrapRect.height;
      var above = relativeTop > 0.2;

      tooltip.classList.remove('above', 'below');
      tooltip.classList.add(above ? 'above' : 'below');

      // Make visible to measure
      tooltip.style.opacity = '0';
      tooltip.classList.add('visible');

      var ttWidth = tooltip.offsetWidth;
      var ttHeight = tooltip.offsetHeight;

      var left = btnRect.left + btnRect.width / 2 - ttWidth / 2;
      // Clamp to viewport
      left = Math.max(8, Math.min(left, window.innerWidth - ttWidth - 8));

      var top;
      if (above) {
        top = btnRect.top - ttHeight - 10 + window.scrollY;
      } else {
        top = btnRect.bottom + 10 + window.scrollY;
      }

      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
      tooltip.style.opacity = '';
      activeHotspot = btn;
    }

    function hideTooltip() {
      tooltip.classList.remove('visible');
      activeHotspot = null;
    }

    var isTouch = 'ontouchstart' in window;

    document.querySelectorAll('.hotspot').forEach(function (btn) {
      if (isTouch) {
        btn.addEventListener('click', function (e) {
          e.stopPropagation();
          if (activeHotspot === btn) {
            hideTooltip();
          } else {
            showTooltip(btn);
          }
        });
      } else {
        btn.addEventListener('mouseenter', function () { showTooltip(btn); });
        btn.addEventListener('mouseleave', function () { hideTooltip(); });
      }
    });

    if (isTouch) {
      document.addEventListener('click', function () { hideTooltip(); });
    }
  }

  /* ── Feature 4: Launch-a-Run Button ── */
  function initLaunchButton() {
    var wraps = document.querySelectorAll('.pipeline-launch-wrap');
    wraps.forEach(function (wrap) {
      var overlay = wrap.querySelector('.launch-overlay');
      var btn = wrap.querySelector('.launch-btn');
      var video = wrap.querySelector('video');
      if (!overlay || !btn || !video) return;

      btn.addEventListener('click', function () {
        overlay.classList.add('fade-out');
        video.currentTime = 0;
        video.play().catch(function () {});
      });

      video.addEventListener('ended', function () {
        overlay.classList.remove('fade-out');
        video.currentTime = 0;
      });
    });
  }

  /* ── Feature 5: Back-to-Top Button ── */
  function initBackToTop() {
    var btn = document.createElement('button');
    btn.className = 'back-to-top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 16V4"/><path d="M4 10l6-6 6 6"/></svg>';
    document.body.appendChild(btn);

    var ticking = false;
    window.addEventListener('scroll', function () {
      if (!ticking) {
        requestAnimationFrame(function () {
          if (window.scrollY > 400) {
            btn.classList.add('visible');
          } else {
            btn.classList.remove('visible');
          }
          ticking = false;
        });
        ticking = true;
      }
    });

    btn.addEventListener('click', function () {
      window.scrollTo({ top: 0 });
    });
  }

  /* ── Init on DOM ready ── */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  function init() {
    initLazyVideos();
    initParallax();
    initHotspots();
    initLaunchButton();
    initBackToTop();
  }
})();
