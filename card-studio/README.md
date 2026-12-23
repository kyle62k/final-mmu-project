# Wajh card studio

A phone-first web app for designing the face of a payment card. English and Arabic, no build step, no server.

- 120 original skins (20 patterns, 13 palettes), all drawn in code, so exports stay sharp.
- Studio: pattern, colours, finish, border, emblem, text or your own photo, with undo and redo.
- Wallet of saved designs, with a preview at a reader. The preview never makes a payment.
- Exports a 1536 x 969 PNG (the size used for Wallet card art) and a phone wallpaper.

## Run it

    cd card-studio
    python3 -m http.server 8000

Open http://localhost:8000. Hosted on any HTTPS static host, it can be added to the Home Screen, works offline and can tilt the card with the phone.

## What it cannot do

Apple has no public way for an app to change a bank card's picture in Wallet. The Save screen explains the unofficial, computer-based route and its risks.

## Files

- `engine.js` draws a card from a small design object. Add a pattern to `ART` and `FAM` to get new skins.
- `app.js` holds the screens, wallet, export and both languages. "Describe a card" appears only when the page runs inside claude.ai.
- `style.css`, `index.html`, `sw.js` (offline copy), `manifest.webmanifest`, `icon.png`.
