/* WhatsApp Enquiry Widget - VEZLIVO Technologies (MIT)
   Usage:
   <script src="whatsapp-widget.js" data-whatsapp-number="919876543210"
           data-whatsapp-message="Hello, I have an enquiry." defer></script>
   Or call initWhatsAppEnquiryWidget({ number: '919876543210', message: 'Hello' }).
   No tracking, no cookies, no network calls: it only builds a wa.me link. */
(function () {
  'use strict';
  function cleanNumber(value) { return String(value || '').replace(/[^0-9]/g, ''); }
  function buildUrl(number, message) {
    var base = 'https://wa.me/' + cleanNumber(number);
    return message ? base + '?text=' + encodeURIComponent(message) : base;
  }
  function initWhatsAppEnquiryWidget(options) {
    var opts = options || {};
    var number = cleanNumber(opts.number);
    if (!number) { console.warn('[whatsapp-widget] A WhatsApp number is required.'); return null; }
    var label = opts.label || 'Chat on WhatsApp';
    var link = document.createElement('a');
    link.href = buildUrl(number, opts.message || 'Hello, I have an enquiry.');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    link.setAttribute('aria-label', label);
    link.style.cssText = 'position:fixed;right:1rem;bottom:1rem;z-index:9999;background:#128c4a;color:#fff;padding:.8rem 1.1rem;border-radius:999px;text-decoration:none;font:600 1rem system-ui,sans-serif;box-shadow:0 8px 24px rgba(0,0,0,.25)';
    document.body.appendChild(link);
    return link;
  }
  window.initWhatsAppEnquiryWidget = initWhatsAppEnquiryWidget;
  window.buildWhatsAppEnquiryUrl = buildUrl;
  var script = document.currentScript;
  if (script && script.dataset.whatsappNumber) {
    var start = function () { initWhatsAppEnquiryWidget({ number: script.dataset.whatsappNumber, message: script.dataset.whatsappMessage, label: script.dataset.whatsappLabel }); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  }
})();
