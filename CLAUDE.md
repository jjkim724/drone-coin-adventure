# 드론 코인 대모험 — 작업 안내

초등학생용 웹 아케이드 게임. 이 폴더(시놀로지 드라이브 `아케이드게임`)가 **작업 원본**이다.
(예전 작업 폴더 `D:\JE_Game_Project`는 2026-12-12에 여기로 옮겼고, 더 이상 쓰지 않는다.)

## 파일
- `index.html` 페이지·스타일 / `game.js` 게임 로직(`CONFIG`에 수치) / `backgrounds.js` 25단계 배경 /
  `drones.js` 드론 36종 + 골드 드론과 특수 기능 / `custom.js` 나만의 드론(편집기·저장)
- `GAME_DESIGN.md` 기획서(규칙이 바뀌면 함께 고친다) / `DEPLOY.md` 배포 방법 / `qr_code.png` 접속 QR

## 실행·확인
- 미리보기: `.claude/launch.json`의 `drone-game` (python http.server 8765).
- 브라우저 창이 숨겨져 있으면 requestAnimationFrame이 멈추므로, 테스트할 때는 페이지에서
  `window.requestAnimationFrame = (cb) => setTimeout(() => cb(performance.now()), 16)` 로 바꿔서 확인한다.
- 사용자와의 대화는 한국어로 한다.

## 배포 (GitHub Pages)
- 게임 주소: https://jjkim724.github.io/drone-coin-adventure/ (저장소 jjkim724/drone-coin-adventure, main 브랜치)
- 고친 뒤 `git add` → `git commit` → `git push` 하면 1~2분 뒤 반영된다.
- GitHub CLI: `C:\Program Files\GitHub CLI\gh.exe` (bash PATH에 없음). 로그인되어 있음.
- 커밋 메시지는 한국어로, 끝에 Co-Authored-By 줄을 붙인다.

## 꼭 지킬 것
- **기기별 기록을 지우지 말 것.** 저장 키 `droneCoin.*`(unlocked, owned, skin, deviceUnlock, totalCoins, custom, coinReset)는
  이름·형식을 바꾸지 않는다. 업데이트해도 각 기기의 깬 단계·얻은 드론·나만의 드론이 그대로 남아야 한다.
- 단계 잠금: 기본은 잠김. `?unlock=dca-open-7319`로 연 기기만 단계·드론 전체 열림(`?lock`으로 해제).
  골드 드론은 전체 열린 기기라도 누적 코인 300개가 있어야 열림.
- 특수 기능은 8단계부터. 9~15단계 클리어 코인 60, 16~25단계 65.
- 기획에 없는 규칙을 새로 정했으면 사용자에게 알리고 `GAME_DESIGN.md`에 적는다.
- 시험용으로 수치를 바꿨다면(예: `meteorAt`, `jaguarAt`) 커밋 전에 반드시 원래대로 돌린다.

## 시놀로지 드라이브 주의
- `.git` 폴더도 함께 동기화된다. 두 컴퓨터에서 동시에 고치거나 커밋하지 않는다(동기화 충돌 위험).
- 다른 컴퓨터에서 작업하려면 먼저 시놀로지 동기화가 끝났는지 확인한 뒤 시작한다.
