# INICS MÉXICO · ERP auxiliar / 보조 ERP

주 ERP를 보조하는 사내 웹 시스템. 허브(`index.html`)에 모듈을 카드로 붙여 나가는 구조.

## 구조

```
inics-mexico/
├── index.html          허브 — 카드 모듈 목록
├── config.js           공통 설정 (기관명 · Firebase 주소)
├── price-change.html   모듈 1 — 가격 변동 결재 + 사용 설명서
└── README.md
```

모든 파일은 같은 폴더에 둡니다. `config.js`는 모든 모듈이 함께 읽으므로 설정은 여기서만 고칩니다.

## 설정 (config.js)

```js
window.INICS = {
  ORG: 'INICS MÉXICO',
  FB_URL: '',                          // 비우면 브라우저에만 저장 (테스트)
  PATHS: { priceChange: 'price-change' }
};
```

`FB_URL`이 비어 있으면 데이터가 각 브라우저에만 남습니다.
결재를 여러 사람이 돌리려면 반드시 Firebase 주소를 넣어야 합니다.

## 배포

GitHub → 저장소 `inics-mexico` (Public) → 파일 업로드 → Settings → Pages → Branch `main` / root → Save.
접속: `https://<계정>.github.io/inics-mexico/`

## 모듈 추가 방법

1. 새 HTML 파일을 같은 폴더에 추가 (예: `inventory.html`)
2. 파일 상단에 `<script src="config.js"></script>` 추가
3. `config.js`의 `PATHS`에 저장 경로 한 줄 추가
4. `index.html`의 카드 배열에 카드 추가 — `onclick="location.href='inventory.html'"`

## 배포 전 확인

- `price-change.html`의 초기 비밀번호(Director · CEO · 관리자)를 실제 값으로 변경
- Public 저장소이므로 소스에 남는 값은 모두 공개됨
- 보조 도구이며 주 ERP의 원장을 대체하지 않음
