# saudi-whatsapp-link

أداة صغيرة بدون أي مكتبات خارجية لبناء روابط واتساب صحيحة لأرقام الجوال السعودية،
مفيدة لأي موقع شركة صغيرة يحط زر «اطلب عبر واتساب».

A tiny, dependency-free helper that builds correct `wa.me` links for Saudi
mobile numbers — for small-business sites with an "Order on WhatsApp" button.

## Why

Saudi numbers get written many ways: `0551234567`, `+966 55 123 4567`,
`00966551234567`, even with Arabic-Indic digits `٠٥٥١٢٣٤٥٦٧`. A `wa.me` link
needs exactly one format (`966551234567`), and a wrong digit means a lost
customer. This normalizes every common format, validates that it is really a
Saudi mobile (`5xxxxxxxx`), and encodes a prefilled Arabic message safely.

## Usage

```js
import { whatsappLink, normalizeSaudiMobile } from './src/whatsapp-link.js';

whatsappLink('0551234567', 'مرحبًا، أبغى أطلب');
// https://wa.me/966551234567?text=%D9%85%D8%B1%D8%AD%D8%A8%D9%8B%D8%A7%D8%8C...

normalizeSaudiMobile('+966 55 123 4567'); // '966551234567'
normalizeSaudiMobile('0112345678');       // null (landline, not a mobile)
```

Invalid numbers return `null` instead of producing a broken link, so the
caller can hide the button rather than send customers nowhere.

## Demo

Open `index.html` in a browser: type a number and a message, get the link.

## Tests

```sh
node --test
```

## License

MIT — see `LICENSE`.
