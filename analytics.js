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
