# Talon card studio

A phone-first web app for designing the face of a payment card. English and Arabic, no build step, no server.

- 80 original engraved metal skins (10 styles on 8 metals), all drawn in code, so exports stay sharp. Studio also has 20 more patterns.
- Studio: pattern, colours, finish, border, emblem, text or your own photo, with undo and redo.
- Wallet of saved designs, with a preview at a reader. The preview never makes a payment.
- Exports a 1536 x 969 PNG (the size used for Wallet card art) and a phone wallpaper.

## Run it

    cd card-studio
    python3 -m http.server 8000

Open http://localhost:8000. Hosted on any HTTPS static host, it can be added to the Home Screen, works offline and can tilt the card with the phone.

## iPhone app

The app is called Talon. The Xcode project, target and bundle identifier keep the first working name, Wajh, so updates replace the installed app and keep its saved cards.

`ios/Wajh.xcodeproj` wraps the same studio in an iPhone app (iOS 16 or later). It works offline, moves the card's light as you tilt the phone, saves to Photos, shares or AirDrops the card image, and keeps the wallet on the phone. "Describe a card" needs claude.ai, so it is not in the app.

The quick way, with Xcode installed, your Apple ID added in Xcode > Settings > Accounts and the iPhone connected by USB: run `bash card-studio/ios/install.sh`. It builds, installs and opens the app, or says what is missing.

By hand:

1. On a Mac, open `ios/Wajh.xcodeproj` in Xcode. Keep the whole `card-studio` folder together, because the project uses the web files beside it.
2. In Xcode, Settings > Accounts, add your Apple ID.
3. Click the blue Wajh project, then the Wajh target > Signing & Capabilities, and choose your Team. If Xcode says the bundle identifier is taken, change `app.wajh.cardstudio` to one of your own.
4. Connect the iPhone by cable, choose it at the top of the window and press Run.
5. The first time, the iPhone asks you to turn on Developer Mode (Settings > Privacy & Security) and to trust your Apple ID (Settings > General > VPN & Device Management). Then press Run again.

With a free Apple ID the app stops opening after 7 days until you press Run again. A paid Apple Developer account removes that limit.

## What it cannot do

Apple has no public way for an app to change a bank card's picture in Wallet. The Save screen explains the unofficial, computer-based route and its risks.

## Files

- `engine.js` draws a card from a small design object. Add a style to `ART` and `LUX` to get new skins.
- `app.js` holds the screens, wallet, export and both languages. "Describe a card" appears only when the page runs inside claude.ai.
- `ios/Wajh` is the iPhone app: `StudioViewController.swift` (page, tilt, Photos, sharing), `Vault.swift` (saved wallet), `BundleFiles.swift` (serves the web files offline).
- `fonts` holds Alexandria, under the SIL Open Font License in `fonts/OFL.txt`.
- `style.css`, `index.html`, `sw.js` (offline copy), `manifest.webmanifest`, `icon.png`.
