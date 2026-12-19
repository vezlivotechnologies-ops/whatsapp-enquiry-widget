# WhatsApp Enquiry Widget

A tiny, dependency-free WhatsApp enquiry widget for business websites. It adds an accessible floating "Chat on WhatsApp" button that opens WhatsApp with a pre-filled enquiry message.

Maintained by VEZLIVO Technologies (primary maintainer: Prem Shankar, @vezlivotechnologies-ops).

## Features

- One script tag, no dependencies, no build step
- Privacy-friendly: no tracking, no cookies, no network calls — it only builds a `wa.me` link
- Accessible link with an `aria-label`, keyboard focusable
- Customisable number, message and label via data attributes or JavaScript

## Quick start

Add this before `</body>`, using your business WhatsApp number in international format, digits only:

```html
<script src="whatsapp-widget.js"
        data-whatsapp-number="919876543210"
        data-whatsapp-message="Hello, I have an enquiry about your services."
        data-whatsapp-label="Chat on WhatsApp" defer></script>
```

Or initialise it from JavaScript:

```js
initWhatsAppEnquiryWidget({ number: '919876543210', message: 'Hello, I have an enquiry.' });
```

See `demo.html` for a working example (replace the example number first).

## API

- `initWhatsAppEnquiryWidget({ number, message, label })` — adds the floating button and returns the link element.
- `buildWhatsAppEnquiryUrl(number, message)` — returns the `wa.me` URL without touching the DOM.

## Privacy note

Nothing is sent anywhere until the visitor clicks and chooses to send the message in WhatsApp.

## Contributing

Issues and pull requests are welcome. Please keep it dependency-free and accessible.

## License

MIT — see [LICENSE](LICENSE).
