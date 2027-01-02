<p align="center">
  <img src="img/logo.png" width="96" alt="Bitmo logo">
</p>

<h1 align="center">Bitmo</h1>

<p align="center"><a href="README.md">한국어</a> · <b>English</b></p>

<p align="center">
  <b>Walk for coins. Wiggle for tickets.</b><br>
  A workout habit app for iPhone and Apple Watch where you move with a pixel buddy who's just as much of a couch potato as you, starting at 5 minutes a day.
</p>

<p align="center">
  <a href="https://bitmo.matstudio.dev/en/">Website</a> ·
  <a href="https://bitmo.matstudio.dev/en/support/">Help</a> ·
  <a href="https://bitmo.matstudio.dev/en/privacy/">Privacy policy</a> ·
  <a href="mailto:support@matstudio.dev">Contact</a>
</p>

<p align="center">
  <img src="img/app-home-en.png" width="240" alt="Home screen">
  <img src="img/app-history-en.png" width="240" alt="Log screen">
  <img src="img/app-me-en.png" width="240" alt="Me screen">
</p>

> **Coming soon to the App Store.** We're getting ready to launch.

---

## What Bitmo is about

We made Bitmo to turn working out from "something you have to do" into "a quick game with a friend."
No nagging, no guilt for missed days. Just what's on for today, on a single card.

### How a day goes

| | | |
|:---:|:---:|:---:|
| <img src="img/c10.png" width="88" alt=""> | <img src="img/c6.png" width="88" alt=""> | <img src="img/c2.png" width="88" alt=""> |
| **Steps turn into coins** | **Just 5 minutes, together** | **Dress up with what you earn** |
| Bitmo reads your steps from the Health app. Hit your daily goal for coins. Forgot to claim? It keeps the last 7 days for you. | Answer three quick questions and get a 2-week program that fits you. Finish a routine, get a ticket. | Try on everything from hats to sneakers and save the look in one tap. Level up to unlock gifts. |

### There's more

- **Stamp card**: Pick how many days a week you want to move (2, 3, or 4) and get a stamp for every workout day. Hit your goal and bonus coins land on their own.
- **Welcome-back bonus**: Took a few days off? Bitmo is happy to see you.
- **Monthly calendar**: Look back on your steps and workouts at a glance.
- **Your own member card**: Your nickname and your buddy's ID photo on one card. Share it as an image to show off.
- **Human · Dog · Cat**: Pick your buddy and swap the background scene, too.
- **Apple Watch**: The same buddy counts your sets on your wrist.
- **English and Korean**: Bitmo follows your iPhone's language.

<p align="center">
  <img src="img/watch-1-en.png" width="180" alt="Apple Watch main screen">
  <img src="img/watch-2-en.png" width="180" alt="Apple Watch workout screen">
</p>

<p align="center">
  <img src="img/scene-en.png" width="560" alt="A Bitmo background scene">
</p>

## Your logs stay on your iPhone

No sign-up, no servers. Your workout, body, and step logs are stored only on your iPhone (and Apple Watch).
Bitmo only reads your steps from the Health app, and saves workouts there if you want it to.
The [privacy policy](https://bitmo.matstudio.dev/en/privacy/) spells out what goes where.

## Questions

Common questions are collected in [Help](https://bitmo.matstudio.dev/en/support/). For anything else, just email [support@matstudio.dev](mailto:support@matstudio.dev).

---

<details>
<summary><b>About this repository</b> (website source)</summary>

<br>

This repository is the source of the [bitmo.matstudio.dev](https://bitmo.matstudio.dev) website. It does not contain the app's code.

- Plain static HTML and CSS with no build step. GitHub Pages serves the `main` branch as is.
- To view it locally: run `python3 -m http.server 8765`, then open `http://localhost:8765`.
- The character, scene, and app screen images in `img/` were captured from the Bitmo app.
- The privacy policy pages are generated from the source documents with `tools/build_privacy.py` (the English source writes `en/privacy/`).
- English pages live under `en/` (`/en/`, `/en/support/`, `/en/privacy/`).

</details>

## Copyright

© 2027 Bitmo. The contents of this repository, including text, images, and characters, may not be used without permission.
The [Galmuri](https://github.com/quiple/galmuri) font is licensed under the SIL Open Font License 1.1 ([`assets/Galmuri-OFL.md`](assets/Galmuri-OFL.md)).
