/* Checks the name, phone, email and property address on enquiry forms marked data-enquiry-checks
   before /js/formspree-redirect.js sends them. It only catches typos, junk and
   obvious fake details; it cannot prove a number or mailbox really exists. */
(function () {
  'use strict';

  var disposableDomains = [
    'example.com', 'example.co.nz', 'test.com', 'test.co.nz', 'email.com',
    'mailinator.com', 'guerrillamail.com', 'sharklasers.com', '10minutemail.com',
    'tempmail.com', 'temp-mail.org', 'yopmail.com', 'trashmail.com',
    'getnada.com', 'dispostable.com', 'maildrop.cc', 'fakeinbox.com'
  ];

  var typoDomains = {
    'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmai.com': 'gmail.com',
    'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmail.co.nz': 'gmail.com',
    'gnail.com': 'gmail.com', 'hotmial.com': 'hotmail.com', 'hotmail.con': 'hotmail.com',
    'hotmai.com': 'hotmail.com', 'outlook.con': 'outlook.com', 'yaho.com': 'yahoo.com',
    'yahoo.con': 'yahoo.com', 'xtra.co': 'xtra.co.nz', 'xtra.com': 'xtra.co.nz',
    'icloud.con': 'icloud.com'
  };

  function checkName(value) {
    var v = value.trim();
    if (!v) return '';
    if (/[0-9@<>]|https?:|www\./i.test(v)) return 'Please enter your first and last name only.';
    if (v.split(/\s+/).length < 2) return 'Please enter your first and last name.';
    return '';
  }

  function checkPhone(value) {
    var raw = value.trim();
    var fake = 'That phone number does not look right. Please check it so Edita can call you.';
    if (!raw) return '';
    if (/[^0-9+()\-.\s]/.test(raw)) return 'Please enter your phone number using numbers only.';

    var international = /^(\+|00)/.test(raw);
    var d = raw.replace(/\D/g, '');
    if (international) {
      d = d.replace(/^00/, '');
      if (d.indexOf('64') === 0) {
        d = '0' + d.slice(2).replace(/^0/, '');
        international = false;
      }
    }

    if (international) {
      if (d.length < 8 || d.length > 15) return fake;
    } else if (/^02/.test(d)) {
      if (d.length < 9 || d.length > 11) return 'Please check your mobile number, for example 021 123 4567.';
    } else if (/^0[34679]/.test(d)) {
      if (d.length !== 9) return 'Please check your phone number, for example 09 123 4567.';
    } else {
      return 'Please include the area or mobile code, for example 09 or 021.';
    }

    var local = d.slice(3);
    if (/^(\d)\1+$/.test(local)) return fake;
    return '';
  }

  function checkEmail(value) {
    var v = value.trim().toLowerCase();
    if (!v) return '';
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/.test(v)) return 'Please enter a full email address, for example name@gmail.com.';
    var domain = v.split('@')[1];
    if (typoDomains[domain]) return 'Did you mean ' + v.split('@')[0] + '@' + typoDomains[domain] + '?';
    if (disposableDomains.indexOf(domain) !== -1) return 'Please use an email address you check, so Edita can send you your appraisal.';
    return '';
  }

  function checkAddress(value) {
    var v = value.trim();
    if (!v) return '';
    if (/https?:|www\.|@/i.test(v)) return 'Please enter the property address only.';
    if (v.length < 6) return 'Please enter the full property address, for example 12 Example Road, Titirangi.';
    return '';
  }

  var checks = { name: checkName, phone: checkPhone, email: checkEmail, property_address: checkAddress };

  function run(field) {
    var check = checks[field.name];
    if (check) field.setCustomValidity(check(field.value));
  }

  function bind(form) {
    Object.keys(checks).forEach(function (name) {
      var field = form.querySelector('[name="' + name + '"]');
      if (!field) return;
      field.addEventListener('input', function () { run(field); });
      field.addEventListener('blur', function () { run(field); });
    });

    // Capture phase so the checks run before the Formspree redirect handler.
    form.addEventListener('submit', function () {
      Object.keys(checks).forEach(function (name) {
        var field = form.querySelector('[name="' + name + '"]');
        if (field) run(field);
      });
    }, true);
  }

  function initialise() {
    document.querySelectorAll('form[data-enquiry-checks]').forEach(bind);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialise);
  } else {
    initialise();
  }
}());
