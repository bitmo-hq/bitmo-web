# bitmo-web

비트모(Bitmo) 홈페이지 — 소개 · 도움말 · 개인정보 처리방침. GitHub Pages로 `bitmo.app`에 올린다.

- 빌드 도구 없이 정적 HTML·CSS만 쓴다. 색·글꼴은 앱(`bitmo-ios`의 `Theme.swift`)과 같다.
- 캐릭터·장면·앱 화면 그림(`img/`)은 비트모 앱에서 찍어 잘라 낸 것이다.
- 개인정보 처리방침은 앱 저장소의 `docs/PRIVACY_POLICY.md`가 원본이다. 고친 뒤 다시 만든다:
  `python3 tools/build_privacy.py ../bitmo-ios/docs/PRIVACY_POLICY.md`
- 글꼴: Galmuri11 Bold (SIL OFL 1.1, `assets/Galmuri-OFL.md`).
- 문의: support@bitmo.app
