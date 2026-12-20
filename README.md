# WhatsApp Enquiry Widget

**Live demo:** https://vezlivotechnologies-ops.github.io/whatsapp-enquiry-widget/demo.html

A tiny, dependency-free WhatsApp enquiry widget for business websites. It adds an accessible floating "Chat on WhatsApp" button that opens WhatsApp with a pre-filled enquiry message.

Maintained by VEZLIVO Technologies (primary maintainer: Prem Shankar, @vezlivotechnologies-ops).

## Copy-paste installation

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

## Features

- One script tag, no dependencies, no build step
- Privacy-friendly: no tracking, no cookies, no network calls — it only builds a `wa.me` link
- Accessible link with an `aria-label`, keyboard focusable
- Customisable number, message and label via data attributes or JavaScript

## Options

| Option | Data attribute | Required | Default | Notes |
| --- | --- | --- | --- | --- |
| `number` | `data-whatsapp-number` | Yes | — | International format, digits only (e.g. `919876543210`). Non-digits are stripped. |
| `message` | `data-whatsapp-message` | No | `Hello, I have an enquiry.` | Pre-filled WhatsApp message text. |
| `label` | `data-whatsapp-label` | No | `Chat on WhatsApp` | Button text; also used as the `aria-label`. |

The button is fixed at the bottom-right of the page. `initWhatsAppEnquiryWidget(...)` returns the link element, so you can restyle it from your own code if needed.

## API

- `initWhatsAppEnquiryWidget({ number, message, label })` — adds the floating button and returns the link element.
- `buildWhatsAppEnquiryUrl(number, message)` — returns the `wa.me` URL without touching the DOM.

## Privacy note

Nothing is sent anywhere until the visitor clicks and chooses to send the message in WhatsApp.

---

## हिंदी में — आसान शुरुआत

यह किसी भी बिज़नेस वेबसाइट पर WhatsApp एनक्वायरी बटन जोड़ने का छोटा-सा विजेट है। कोई लाइब्रेरी या बिल्ड स्टेप नहीं चाहिए।

**लाइव डेमो:** https://vezlivotechnologies-ops.github.io/whatsapp-enquiry-widget/demo.html

1. `whatsapp-widget.js` फ़ाइल अपनी वेबसाइट में रखें।
2. ऊपर दिया गया `<script>` कोड `</body>` से पहले लगाएँ।
3. `data-whatsapp-number` में अपना WhatsApp नंबर अंतरराष्ट्रीय फॉर्मेट में लिखें, सिर्फ़ अंक (जैसे `919876543210`)।
4. चाहें तो `data-whatsapp-message` में पहले से लिखा संदेश और `data-whatsapp-label` में बटन का टेक्स्ट बदलें।

यह विजेट कोई ट्रैकिंग या कुकी इस्तेमाल नहीं करता — यह सिर्फ़ WhatsApp का लिंक बनाता है, और संदेश भेजना विज़िटर के हाथ में रहता है।

## Contributing

Issues and pull requests are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md). Please keep it dependency-free and accessible.

## License

MIT — see [LICENSE](LICENSE).
