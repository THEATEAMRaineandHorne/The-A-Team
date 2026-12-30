(function () {
  window.dataLayer = window.dataLayer || [];

  function gtag() {
    window.dataLayer.push(arguments);
  }

  window.gtag = gtag;

  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-88WTQFKQV6';
  document.head.appendChild(script);

  gtag('js', new Date());
  gtag('config', 'G-88WTQFKQV6');

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="tel:"]');

    if (!link) return;

    gtag('event', 'phone_click', {
      phone_number: link.getAttribute('href').replace('tel:', ''),
      page_location: window.location.href
    });
  });

  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="mailto:"]');

    if (!link) return;

    gtag('event', 'email_click', {
      email_address: link.getAttribute('href').replace('mailto:', ''),
      page_location: window.location.href
    });
  });
})();


// Shared calculator navigation; independent of analytics consent or network delivery.
(function () {
  function addCalculatorLink() {
    var zh = /^zh(?:-|$)/i.test(document.documentElement.lang) || location.pathname.indexOf('/zh-hans/') === 0;
    var href = (zh ? '/zh-hans/' : '/') + 'property-selling-costs-calculator/';
    if (location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') === href.replace(/\/$/, '')) return;
    var nav = document.querySelector('header nav') || document.querySelector('nav.nav') || document.querySelector('nav[aria-label="Main navigation"]');
    if (!nav) return;
    var existing = Array.prototype.some.call(nav.querySelectorAll('a[href]'), function (a) {
      return a.origin === location.origin && a.pathname.replace(/\/$/, '') === href.replace(/\/$/, '');
    });
    if (existing) return;
    var target = nav.querySelector('.nav-services .dropdown-menu') || nav.querySelector('.nav-links') || nav;
    var link = document.createElement('a');
    link.href = href;
    link.textContent = zh ? '免费卖房费用计算器' : 'Selling Costs Calculator';
    var language = target.querySelector('a[hreflang]');
    if (language && language.parentNode === target) target.insertBefore(link, language);
    else target.appendChild(link);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCalculatorLink, {once:true});
  else addCalculatorLink();
})();


// Appraisal engagement only; never read form fields or financial inputs.
(function () {
  'use strict';
  var match = location.pathname.match(/^\/(zh-hans\/)?free-home-appraisal-(new-lynn|titirangi|blockhouse-bay|lynfield|green-bay|glen-eden|kelston|new-windsor|avondale|glendene|mount-roskill)(?:\/index\.html|\/)?$/);
  if (!match) return;
  var suburb = match[2];
  var language = match[1] ? 'zh-Hans' : 'en-NZ';
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link || typeof window.gtag !== 'function') return;
    var url = new URL(link.href, location.href);
    if (url.origin !== location.origin) return;
    var path = url.pathname.replace(/^\/zh-hans\//, '/').replace(/\/index\.html$/, '/').replace(/\/$/, '');
    var eventName;
    if (path === '/Sample_Property_Appraisal_Edita_Universal.pdf') eventName = 'sample_appraisal_view';
    else if (path === '/market-reports/' + suburb) eventName = 'market_report_click';
    else if (url.pathname.replace(/index\.html$/, '').replace(/\/$/, '') === location.pathname.replace(/index\.html$/, '').replace(/\/$/, '') && url.hash === '#request-appraisal') eventName = 'appraisal_cta_click';
    else if (path === '/property-selling-costs-calculator') eventName = 'selling_calculator_click';
    if (eventName) window.gtag('event', eventName, {
      appraisal_suburb: suburb,
      appraisal_language: language,
      link_placement: link.closest('header, nav') ? 'navigation' : link.closest('footer') ? 'footer' : link.closest('#sample-property-appraisal') ? 'sample_section' : 'content'
    });
  });
})();
