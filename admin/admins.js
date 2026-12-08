// 관리자 사이트에 들어올 수 있는 구글 계정 이메일 목록
// 예: window.ADMIN_EMAILS = ['myname@gmail.com'];
window.ADMIN_EMAILS = ['mysook123456@gmail.com'];

// 구글 로그인 없이 들어오는 관리자 비밀번호 (SHA-256 값만 저장, 비밀번호 자체는 여기 없음)
// 비밀번호로 들어오면 현황·앱 화면을 볼 수 있고, 팝업 켜기·끄기는 구글 관리자 로그인이 필요해요.
// 비워 두면('') 비밀번호 입장이 꺼져요.
window.ADMIN_PASS_SHA256 = 'fadac47d26657f091c41a69ceb92f80314e77e8cf97d8a88d5897bf3f36ebb38';
