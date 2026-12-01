# Business audio overviews — December 1, 2026

## Delivery

One HTML page, `audio.html`, contains both user-supplied recordings as inline MP3 players. Linked from the review navigator's Guides menu and Start here. The seven-card homepage remains intact. Customer preview navigation excludes the audio page.

Recording 1: Structuring a two-company excavation business — 40:49.
Recording 2: The dual-company septic permitting strategy — 50:05.

Both originals remain unchanged in the user's Downloads folder. Converted locally to mono 44.1 kHz, 64 kbps MP3. Local speech transcription used for content review; no external transcription API. Transcripts are not published. Recording statements remain planning material; no business terms changed or recording claims endorsed.

## Functionality and verification

Native phone/desktop players, 15-second skip buttons, speed selection, one recording at a time, browser-local saved positions. No autoplay or download required to listen. Playback controls remain available without JavaScript.

PHP gate adds only the audio page and public audio asset extensions, same-origin media CSP and GET/HEAD byte-range streaming. Private configuration/API restrictions remain unchanged. `tests/audio-range-test.py` passes 23 cases, including partial content, suffix ranges, invalid ranges, HEAD and private file denial. PHP and JavaScript syntax checks pass.

Local browser verification: both metadata durations, actual playback, seek, speed change, automatic pause of the other recording, reload/resume and no horizontal overflow at 390px. Native screenshot capture unavailable; no screenshot-based visual audit claimed.

## Release state

Backup tag `backup-06-before-audio-overviews-2026-12-01` pushed before edits, preserving 56cd0a7. Source ready for deployment. Hostinger sign-in required in current browser; live publication is pending authentication. Do not represent the audio URL as published until live playback and ranged responses are verified.

## Files

Mirrored under `hosting/public_html/` and `app/public/`:
- `audio.html`
- `assets/audio.css`
- `assets/audio.js`
- `assets/audio/two-company-excavation-business.mp3`
- `assets/audio/septic-permitting-strategy.mp3`
- `assets/review-nav.js`
- `start-here.html`
- `review-gate.php`

Additional source: `tests/audio-range-test.py` and this release note. The upload archive contains only the eight changed public files, never private configuration or job records.

## Source integrity

- `Structuring_a_Two_Company_Excavation_Business.m4a`: source SHA-256 `56afe26ef204ef720da739f454f07e755bcf65f0467595fa8dcb80abcce5debf`; published `two-company-excavation-business.mp3` (19,595,850 bytes), SHA-256 `55a518106644203177abd7543a6e37ccf7c924cbc9d0e14d02a080a3a4e13948`.
- `The_Dual_Company_Septic_Permitting_Strategy.m4a`: source SHA-256 `fbd6b8079ddc5544409a1a79311528164a6f09faa786fc07a7398086c937722d`; published `septic-permitting-strategy.mp3` (24,041,473 bytes), SHA-256 `76917833f56d4aa527337a9f03627843673022b1fd90c0254aab6af836f9063f`.
