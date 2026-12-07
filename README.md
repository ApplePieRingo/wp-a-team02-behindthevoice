Hallo, if you're read this i need your attention to read all of this.
This project is made by 

| No | Name | NIM | Role |
| --- | --- | --- | --- |
| 1 | Joseph Alexander Daniswara | 5803026009 | Lead Leader Project |
| 2 | Gregorius Enrico Markandeya | 5803026002 | Interaction Lead |
| 3 | Gaudentius Savio Ritan | 5803026027 | Interaction Lead |
| 4 | Melni Rambu Luba Awa | 5803026028 | UI/Design Lead |

And This is **BEHIND THE VOICE**

# BEHIND THE VOICE

**Digital Music Seminar: Understanding the Difference Between Vocaloid and AI-Generated Music**

A responsive multi-page web application built by **Team 02 (Class WP-A)** for the **BEHIND THE VOICE** digital music seminar (`Sabtu, 12 Desember 2026`, `08.00–11.30 WIB`, `Auditorium Kampus Kalijudan / Live Zoom`). The site educates visitors on how human-authored Vocaloid voice-bank synthesis differs from neural AI-generated music, showcases speakers and the event schedule, features an interactive Live2D Hatsune Miku mascot, and collects participant registrations through a serverless PHP + Supabase PostgreSQL backend.

## Live Website & Repository

* **Live Deployment:** https://wp-a-team02-behindthevoice.vercel.app
* **Repository:** https://git-eng.ukwms.ac.id/2627-web-programming/wp-a-team02-behindthevoice.git

## Pages & Features

* **Home (`index.html`):** Full-viewport Live2D Hatsune Miku peeker stage with cursor/touch eye-and-head tracking, dynamic speech chatbox, gripping SVG hands divider, scroll-shrinking title, scroll-revealed sticky navbar, and seminar overview cards.
* **About (`about.html`):** Event background (`Latar Belakang`), seminar goals (`Tujuan Seminar`), target audience (`Untuk Peserta`), and floating circular Live2D Miku avatar widget.
* **Comparison & Learning (`comparison-learning.html`):** Side-by-side comparison of `Vocaloid` vs. `AI-Generated Music`, core learning topics (`Hal yang Dipelajari`), and a hidden 31-click Vocaloid card Easter egg.
* **Speakers & Schedule (`speakers-schedule.html`):** Three-column speaker cards with circular portraits and a five-session chronological rundown (`08.00` to `11.00 WIB`).
* **Contact (`contact.html`):** Committee contact channels (Email, WhatsApp, Instagram) and navigation to registration.
* **Registration (`api/registration.php`):** Serverless PHP endpoint (`vercel-php@0.9.0`) validating participant inputs and storing registrations in Supabase PostgreSQL.

## Screenshots

> Replace the placeholder paths below with your captured screenshots in `docs/screenshots/` (or `assets/images/`).

### Desktop (`1280px`)
<p align="center">
  <img src="assets/images/Screenshots/1.png" alt="Home Page Desktop" width="700"><br>
  <img src="assets/images/Screenshots/2.png" alt="Comparison & Learning Desktop" width="700"><br>
  <img src="assets/images/Screenshots/3.png" alt="Registration Form Desktop" width="700">
</p>

### Mobile (`360px`)
<p align="center">
  <img src="assets/images/Screenshots/m1.png" alt="Home Page Mobile" width="260">
  <img src="assets/images/Screenshots/m2.png" alt="About Page Mobile" width="260">
  <img src="assets/images/Screenshots/m3.png" alt="Registration Form Mobile" width="260">
</p>

## Feature and Page Ownership

| Page / Feature | File(s) | Primary Owner | Contributor(s) |
| :--- | :--- | :--- | :--- |
| Home Page & Hero Stage | `index.html` | Joseph Alexander Daniswara (`5803026009`) | `[Teammate(s)]` |
| About Page | `about.html` | Joseph Alexander Daniswara (`5803026009`) | `[Teammate(s)]` |
| Comparison & Learning | `comparison-learning.html` | Joseph Alexander Daniswara (`5803026009`) | `[Teammate(s)]` |
| Speakers & Schedule | `speakers-schedule.html` | Joseph Alexander Daniswara (`5803026009`) | `[Teammate(s)]` |
| Contact Page | `contact.html` | Joseph Alexander Daniswara (`5803026009`) | `[Teammate(s)]` |
| Design System & Responsive CSS | `css/style.css` | Melni Rambu Luba Awa ('5803026028') | `[Teammate(s)]` |
| Live2D Miku Peeker, Avatar & Easter Egg | `js/miku.js` | Joseph Alexander Daniswara (`5803026009`) | — |
| Mobile Nav Drawer & UI Utilities | `js/script.js` | Gaudentius Savio Ritan ('5803026027') | - |
| Registration Backend & Database | `api/registration.php`, `vercel.json` | Gregorius Enrico Markandeya ('5803026002') | Joseph Alexander Daniswara (`5803026009`) |

## Credits & Acknowledgements

* **Live2D Model:** Hatsune Miku *"いますぐ輪廻" (`RetrynowMiku`)* by **Ruby呜哔うび** | Character © **Crypton Future Media, INC.**
* **Live2D & WebGL Libraries:**
  * [PixiJS v6.5.10](https://pixijs.com/)
  * [Live2D Cubism SDK Core v5.1.0](https://www.live2d.com/en/sdk/download/web/)
  * [pixi-live2d-display@0.4.0](https://github.com/guansss/pixi-live2d-display)
* **Typography:** [Google Fonts](https://fonts.google.com/) — *Space Grotesk* and *Inter*
* **Hosting & Backend:**
  * [Vercel](https://vercel.com/) with [`vercel-php@0.9.0`](https://www.npmjs.com/package/vercel-php)
  * [Supabase](https://supabase.com/) (PostgreSQL Session Pooler)