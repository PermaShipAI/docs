/**
 * PermaShip.ai — CCPA/GDPR-style cookie consent
 * Granular opt-in/opt-out; analytics (gtag) loads only after consent.
 */
(function () {
  const STORAGE_KEY = 'permaship_cookie_consent';
  const GA_ID = 'G-DHVD9T8JTN';
  const META_PIXEL_ID = '1230342985799529';

  const defaultConsent = {
    necessary: true,
    analytics: false,
    marketing: false,
    timestamp: null
  };

  function getStored() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.necessary !== 'undefined' && typeof parsed.analytics !== 'undefined') {
        return {
          necessary: true,
          analytics: !!parsed.analytics,
          marketing: !!parsed.marketing,
          timestamp: parsed.timestamp || null
        };
      }
    } catch (_) {}
    return null;
  }

  function saveConsent(consent) {
    const payload = {
      necessary: true,
      analytics: !!consent.analytics,
      marketing: !!consent.marketing,
      timestamp: Date.now()
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
    window.permashipConsent = payload;
    applyConsent(payload);
  }

  function loadGtag() {
    if (window.__permashipGtagLoaded) return;
    window.__permashipGtagLoaded = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function loadMetaPixel() {
    if (window.__permashipMetaPixelLoaded) return;
    window.__permashipMetaPixelLoaded = true;
    var f = window, b = document, e = 'script', v = 'https://connect.facebook.net/en_US/fbevents.js';
    if (f.fbq) return;
    var n = (f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    });
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = true;
    n.version = '2.0';
    n.queue = [];
    var t = b.createElement(e);
    t.async = true;
    t.src = v;
    var s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
    fbq('init', META_PIXEL_ID);
    fbq('track', 'PageView');
  }

  function applyConsent(consent) {
    if (consent.analytics) loadGtag();
    if (consent.marketing) loadMetaPixel();
  }

  function renderBanner(openCustomize) {
    const stored = getStored();
    if (stored && !openCustomize) {
      window.permashipConsent = stored;
      applyConsent(stored);
      return;
    }

    const consent = stored || { ...defaultConsent };
    window.permashipConsent = consent;

    const root = document.createElement('div');
    root.id = 'cookie-consent-root';
    root.setAttribute('aria-live', 'polite');
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Cookie preferences');

    const showCustom = openCustomize || false;

    function setShowCustom(v) {
      panelCustom.classList.toggle('hidden', !v);
      panelActions.classList.toggle('hidden', !!v);
    }

    function getToggleState() {
      return {
        necessary: true,
        analytics: toggleAnalytics.checked,
        marketing: toggleMarketing.checked
      };
    }

    function onAcceptAll() {
      saveConsent({ necessary: true, analytics: true, marketing: true });
      root.remove();
    }

    function onRejectNonEssential() {
      saveConsent({ necessary: true, analytics: false, marketing: false });
      root.remove();
    }

    function onSavePreferences() {
      saveConsent(getToggleState());
      root.remove();
    }

    root.innerHTML = `
    <div id="cookie-consent-backdrop" class="cookie-consent-backdrop"></div>
    <div id="cookie-consent-banner" class="cookie-consent-banner">
      <div class="cookie-consent-inner">
        <div id="cookie-consent-actions" class="cookie-consent-actions ${showCustom ? 'hidden' : ''}">
          <p class="cookie-consent-text">
            We use cookies for essential site operation and, with your consent, analytics to improve our site.
            You can choose which categories you allow.
          </p>
          <div class="cookie-consent-buttons">
            <button type="button" id="cookie-btn-accept" class="cookie-btn cookie-btn-primary">Accept all</button>
            <button type="button" id="cookie-btn-reject" class="cookie-btn cookie-btn-secondary">Reject non-essential</button>
            <button type="button" id="cookie-btn-customize" class="cookie-btn cookie-btn-ghost">Customize</button>
          </div>
        </div>
        <div id="cookie-consent-custom" class="cookie-consent-custom ${showCustom ? '' : 'hidden'}">
          <h3 class="cookie-consent-heading">Cookie preferences</h3>
          <p class="cookie-consent-text mb-4">Choose which cookie categories you allow. Necessary cookies are required for the site to function.</p>
          <ul class="cookie-consent-toggles">
            <li class="cookie-consent-row">
              <div>
                <span class="cookie-consent-label">Necessary</span>
                <span class="cookie-consent-desc">Required for the site to work. Cannot be disabled.</span>
              </div>
              <input type="checkbox" id="cookie-toggle-necessary" checked disabled class="cookie-toggle" aria-label="Necessary cookies (always on)">
            </li>
            <li class="cookie-consent-row">
              <div>
                <span class="cookie-consent-label">Analytics</span>
                <span class="cookie-consent-desc">Helps us understand how visitors use the site (e.g. Google Analytics).</span>
              </div>
              <input type="checkbox" id="cookie-toggle-analytics" class="cookie-toggle" aria-label="Allow analytics cookies" ${consent.analytics ? 'checked' : ''}>
            </li>
            <li class="cookie-consent-row">
              <div>
                <span class="cookie-consent-label">Marketing</span>
                <span class="cookie-consent-desc">Used for advertising or remarketing (e.g. Meta Pixel).</span>
              </div>
              <input type="checkbox" id="cookie-toggle-marketing" class="cookie-toggle" aria-label="Allow marketing cookies" ${consent.marketing ? 'checked' : ''}>
            </li>
          </ul>
          <div class="cookie-consent-custom-buttons">
            <button type="button" id="cookie-btn-save" class="cookie-btn cookie-btn-primary">Save preferences</button>
            <button type="button" id="cookie-btn-back" class="cookie-btn cookie-btn-ghost">Back</button>
          </div>
        </div>
        <p class="cookie-consent-privacy">
          <a href="privacy-policy.html" class="cookie-consent-link">Privacy Policy</a>
        </p>
      </div>
    </div>`;

    document.body.appendChild(root);

    var criticalStyle = document.createElement('style');
    criticalStyle.textContent =
      '#cookie-consent-root{position:fixed;inset:0;z-index:9998;pointer-events:none}' +
      '#cookie-consent-root .cookie-consent-banner{position:fixed;bottom:0;left:0;right:0;z-index:9999;background:#1F2937;pointer-events:auto;padding:1.25rem 1.5rem;box-shadow:0 -8px 32px rgba(0,0,0,.3)}' +
      '#cookie-consent-root .cookie-consent-inner{max-width:56rem;margin:0 auto}' +
      '#cookie-consent-root button.cookie-btn{display:inline-flex;align-items:center;padding:.5rem 1.25rem;margin:0 .25rem .25rem 0;font:600 .875rem inherit;cursor:pointer;border-radius:999px;border:1px solid transparent;-webkit-appearance:none;appearance:none}' +
      '#cookie-consent-root button.cookie-btn-primary{background:#12B3B3;color:#0B1220;border-color:#12B3B3}' +
      '#cookie-consent-root button.cookie-btn-secondary{background:transparent;color:#F7FAFC;border-color:rgba(148,163,184,.4)}' +
      '#cookie-consent-root button.cookie-btn-ghost{background:transparent;color:#94A3B8}' +
      '#cookie-consent-root .cookie-consent-text{color:#F7FAFC;font-size:.9375rem;margin:0 0 1rem}' +
      '#cookie-consent-root .cookie-consent-buttons{display:flex;flex-wrap:wrap;gap:.5rem;margin-bottom:.5rem}' +
      '#cookie-consent-root .cookie-consent-actions.hidden,#cookie-consent-root .cookie-consent-custom.hidden{display:none!important}';
    root.insertBefore(criticalStyle, root.firstChild);

    const panelActions = root.querySelector('#cookie-consent-actions');
    const panelCustom = root.querySelector('#cookie-consent-custom');
    const toggleAnalytics = root.querySelector('#cookie-toggle-analytics');
    const toggleMarketing = root.querySelector('#cookie-toggle-marketing');

    root.querySelector('#cookie-btn-accept').addEventListener('click', onAcceptAll);
    root.querySelector('#cookie-btn-reject').addEventListener('click', onRejectNonEssential);
    root.querySelector('#cookie-btn-customize').addEventListener('click', function () { setShowCustom(true); });
    root.querySelector('#cookie-btn-back').addEventListener('click', function () { setShowCustom(false); });
    root.querySelector('#cookie-btn-save').addEventListener('click', onSavePreferences);

    if (showCustom) setShowCustom(true);
  }

  window.permashipCookiePreferences = function () {
    renderBanner(true);
  };

  document.addEventListener('DOMContentLoaded', function () {
    renderBanner(false);
    document.body.addEventListener('click', function (e) {
      if (e.target.closest('#cookie-preferences-link')) {
        e.preventDefault();
        window.permashipCookiePreferences();
      }
    });
  });
})();
