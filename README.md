<p align="center">
  <img src="img/logo.png" width="96" alt="비트모 로고">
</p>

<h1 align="center">비트모 BITMO</h1>

<p align="center"><b>한국어</b> · <a href="README.en.md">English</a></p>

<p align="center">
  <b>걸으면 코인, 꼼지락하면 티켓.</b><br>
  나랑 똑같이 저질체력인 도트 친구와 하루 5분부터 같이 움직이는 아이폰 · 애플워치 운동 습관 앱
</p>

<p align="center">
  <a href="https://bitmo.matstudio.dev">홈페이지</a> ·
  <a href="https://bitmo.matstudio.dev/support/">도움말</a> ·
  <a href="https://bitmo.matstudio.dev/privacy/">개인정보 처리방침</a> ·
  <a href="mailto:support@matstudio.dev">문의</a>
</p>

<p align="center">
  <img src="img/app-home.png" width="240" alt="홈 화면">
  <img src="img/app-history.png" width="240" alt="기록 화면">
  <img src="img/app-me.png" width="240" alt="나 화면">
</p>

> **곧 App Store에서 만나요.** 지금은 출시를 준비하고 있어요.

---

## 비트모는 이런 앱이에요

운동을 "해야 하는 일"이 아니라 "친구랑 하는 짧은 놀이"로 바꿔 보려고 만들었어요.
다그치지 않고, 빠진 날을 탓하지 않고, 오늘 할 것만 한 장에 보여 줘요.

### 하루는 이렇게 돌아가요

| | | |
|:---:|:---:|:---:|
| <img src="img/c10.png" width="88" alt=""> | <img src="img/c6.png" width="88" alt=""> | <img src="img/c2.png" width="88" alt=""> |
| **걸음은 코인이 돼요** | **딱 5분, 같이 꼼지락** | **모은 걸로 꾸며요** |
| 건강 앱의 걸음 수를 읽어 하루 목표를 채우면 코인. 깜빡한 날도 최근 7일까지 챙겨 둬요. | 세 가지만 물으면 나에게 맞는 2주 프로그램을 골라 드려요. 루틴을 끝내면 티켓 한 장. | 머리부터 신발까지 입혀 보고 한 번에 저장. 레벨이 오르면 선물도 열려요. |

### 이런 것도 있어요

- **도장판**: 한 주에 며칠 움직일지(주 2·3·4일) 직접 정하고, 운동한 날마다 도장 하나. 목표를 채우면 보너스 코인이 저절로 들어와요.
- **다시 시작 보너스**: 며칠 쉬었다 돌아와도 반겨 줘요.
- **한 달 달력**: 걸음과 운동을 한눈에 돌아봐요.
- **나만의 회원증**: 닉네임과 키운 친구를 증명사진처럼 한 장에. 그림으로 보내 자랑할 수도 있어요.
- **사람 · 강아지 · 고양이**: 친구를 고르고, 배경 장면도 바꿔 입혀요.
- **애플워치**: 손목에서도 같은 친구가 세트를 세어 줘요.
- **한국어 · 영어**: 아이폰의 언어 설정을 따라가요.

<p align="center">
  <img src="img/watch-1.png" width="180" alt="애플워치 첫 화면">
  <img src="img/watch-2.png" width="180" alt="애플워치 운동 화면">
</p>

<p align="center">
  <img src="img/scene.png" width="560" alt="비트모 배경 장면">
</p>

## 기록은 내 아이폰 안에

회원가입도, 서버도 없어요. 운동 · 몸 · 걸음 기록은 내 아이폰(과 애플워치) 안에만 저장돼요.
걸음 수는 건강 앱에서 읽기만 하고, 운동은 원하면 건강 앱에 기록해요.
무엇을 어디에 두는지는 [개인정보 처리방침](https://bitmo.matstudio.dev/privacy/)에 다 적어 뒀어요.

## 자주 묻는 것

궁금한 점은 [도움말](https://bitmo.matstudio.dev/support/)에 모아 두었어요. 거기에 없는 건 [support@matstudio.dev](mailto:support@matstudio.dev)으로 편하게 보내 주세요.

---

<details>
<summary><b>이 저장소에 대해</b> (홈페이지 소스)</summary>

<br>

이 저장소는 [bitmo.matstudio.dev](https://bitmo.matstudio.dev) 홈페이지의 소스예요. 앱 자체의 코드는 들어 있지 않아요.

- 빌드 도구 없이 정적 HTML · CSS만 써요. GitHub Pages가 `main` 브랜치를 그대로 올려요.
- 내 컴퓨터에서 보기: `python3 -m http.server 8765` 뒤 `http://localhost:8765`
- 캐릭터 · 장면 · 앱 화면 그림(`img/`)은 비트모 앱에서 찍어 잘라 낸 것이에요.
- 개인정보 처리방침 페이지는 원본 문서에서 `tools/build_privacy.py`로 만들어요(영어판 원본을 넣으면 `en/privacy/`).
- 영어판 페이지는 `en/` 아래에 있어요(`/en/`, `/en/support/`, `/en/privacy/`).

</details>

## 저작권

© 2027 비트모. 글 · 그림 · 캐릭터를 포함한 이 저장소의 내용은 따로 허락 없이 가져다 쓸 수 없어요.
글꼴 [Galmuri](https://github.com/quiple/galmuri)는 SIL Open Font License 1.1을 따라요([`assets/Galmuri-OFL.md`](assets/Galmuri-OFL.md)).
