/* ============================================================
   INICS MÉXICO · ERP auxiliar / 보조 ERP
   Configuración común de todos los módulos — 모든 모듈 공통 설정
   이 파일 하나만 고치면 전체 모듈에 적용됩니다.
   ============================================================ */
window.INICS = {

  /* Razón social — 문서 머리글에 인쇄됩니다 */
  ORG: 'INICS MÉXICO',

  /* Firebase Realtime Database
     비워두면 각 브라우저에만 저장됩니다 (테스트용).
     실제 결재 운영은 반드시 아래 주소를 채우세요.
     예) 'https://inics-mexico-default-rtdb.asia-southeast1.firebasedatabase.app'  */
  FB_URL: '',

  /* 모듈별 저장 경로 — 모듈을 추가할 때 여기에 한 줄씩 늘립니다 */
  PATHS: {
    priceChange: 'price-change'
  }
};
