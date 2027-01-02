// 내용을 고치거나 프로젝트를 추가할 때는 이 파일만 수정하면 됩니다.

const PROFILE = {
  modifiers: ["매일 쌓아 가는", "백엔드", "대학생", "도트도 찍어본", "영상 편집도 하는", "로봇 공부도 하는", "공연하는"], // 첫 화면의 "개발자" 앞에서 차례로 바뀌는 말
  photo: "assets/me.webp",                                            // 사진 파일 경로. 예: "assets/me.jpg"
  intro: "웹 백엔드를 3년 동안 공부했고, 지금은 로보틱스로 꿈을 확장해 나가고 있습니다.",
  seek: ["백엔드 · 로봇 소프트웨어 인턴 기회를 찾고 있습니다.", "연락 주시면 빠르게 답변드리겠습니다."], // 소개 아래 중괄호 안의 문장. 기회를 찾으면 []로 비우기
  facts: [
    ["학력", "한국외국어대학교 휴학 중\n2029년 2월 졸업 예정"],
    ["전공", "컴퓨터공학부, ELLT"],
    ["주력 기술", "Java, Spring Boot"],
    ["배우는 중", "ROS2, YOLO, Isaac Sim"]
  ],
  links: [
    ["Email", "tjsals416@gmail.com", "mailto:tjsals416@gmail.com"],
    ["GitHub", "ulwunsgo", "https://github.com/ulwunsgo"],
    ["Instagram", "ulwunsgo", "https://www.instagram.com/ulwunsgo/"],
    ["LinkedIn", "프로필 보기", "https://www.linkedin.com/in/%EC%84%A0%EB%AF%BC-%EA%B3%A0-368985378/"]
  ]
};

const STACK = [
  ["백엔드", "Java, Spring Boot, Spring Security, JPA, WebSocket", "Archiv와 Yogiyong-in의 로그인, Boo Market의 실시간 채팅을 만들었습니다."],
  ["AI 연동", "Gemini, OpenAI", "Archiv의 이미지 생성과 가방 상태 진단, Yogiyong-in의 리뷰 요약에 썼습니다."],
  ["데이터베이스", "MySQL", "Boo Market의 게시글 목록 조회를 개선했습니다."],
  ["외부 API", "식약처 공공데이터, Cloudflare", "MOAS의 제품 검색과 GDGoC DNS의 레코드 관리에 연결했습니다."],
  ["배포", "Docker, GitHub Actions, Railway", "Archiv를 자동으로 배포하고, 다섯 개 팀 서비스의 배포를 맡았습니다."]
];

// plan: 개발 없이 기획만 했으면 true, led: 팀장으로 한 일(제목을 바꾸려면 ledTitle), lead: 팀장이면 true, ended: 배포가 끝났으면 true, images: 첫 번째가 대표 이미지
const PROJECTS = [
  { id: "archiv", name: "Archiv", year: 2026, period: "2026년 8월", people: "5명", role: "총괄 팀장, 백엔드 팀장", lead: true, ended: true,
    event: "멋쟁이사자처럼 14기 HUFS Global 해커톤", bg: "#ead9c3", gain: "자동 테스트 18개 작성",
    images: ["archiv-start", "archiv-home", "archiv-login"],
    summary: "명품 핸드백의 정품 인증, 여행 기록, AI 상태 진단을 하나로 잇는 디지털 제품 여권 서비스",
    led: ["전체 일정 관리와 역할 분담", "API와 ERD 설계", "기능명세서, API 계약서, 개발 규칙 문서 작성"],
    work: ["회원, 로그인, 마이페이지, 제품 스캔, 스타일링 추천 API 구현", "OpenAI 이미지 분석으로 가방 상태 진단", "Gemini 이미지 생성 프롬프트 개선", "참 배치 저장과 케어 알림 자동 생성", "Docker Compose와 GitHub Actions로 자동 배포", "제품 등록부터 참 조회까지 이어지는 흐름을 포함해 자동 테스트 18개 작성"],
    maps: [
      { title: "전체 구조", cols: [[["화면", "프론트엔드"]], [["Spring Boot", "JWT 인증, REST API"]], [["MySQL", "데이터 저장"], ["Gemini", "참 이미지 후보 3개 생성"], ["OpenAI", "가방 상태 진단"], ["Cloudinary", "이미지 저장"]]], note: "사용자 사진은 화면에서 Cloudinary로 바로 올리고, 서버는 이미지 주소만 받습니다." },
      { title: "자동 배포", cols: [[["GitHub", "master에 코드 반영"]], [["GitHub Actions", "서버에 접속해 배포 실행"]], [["Gabia 서버", "Docker Compose로 다시 실행"]]] }
    ],
    cases: [
      { title: "서로 비슷한 이미지 후보 다양하게 만들기", problem: "AI가 만든 참 후보 3개가 서로 비슷해 고르는 의미가 없었습니다.", fix: "여러 이미지 생성 모델을 비교하고, 후보마다 다른 장소 구도와 조명을 쓰도록 프롬프트를 나눴습니다.", end: "배운 점", result: "기능이 동작하는지뿐 아니라 서비스 목적과 사용자에게 맞는지도 살피게 됐습니다.", link: "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/commit/4aa43ad" },
      { title: "AI 이미지 생성 대기 시간 줄이기", problem: "이미지 후보 3개를 만들려고 Gemini를 차례로 3번 호출해 응답이 늦었습니다.", fix: "세 호출을 병렬로 처리하도록 바꿨습니다.", result: "한 호출이 끝나야 다음 호출을 시작하던 구조를 없앴습니다.", link: "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/commit/4d7181f" },
      { title: "외부 이미지 주소의 보안 위험 막기", problem: "사용자가 입력한 이미지 주소를 서버가 그대로 요청해 SSRF 공격에 쓰일 수 있었습니다.", fix: "서버가 요청할 수 있는 주소를 이미지 저장소인 Cloudinary로 제한했습니다.", result: "허용하지 않은 주소로는 서버가 요청을 보내지 않습니다.", link: "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/commit/4d7181f" }
    ],
    tech: ["Java 21", "Spring Boot", "Spring Security", "JWT", "JPA", "MySQL", "Gemini", "OpenAI", "Docker"],
    docs: [["API 계약서", "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/blob/master/docs/API%EA%B3%84%EC%95%BD%EC%84%9C.md"], ["개발 규칙", "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/blob/master/docs/BE_%EA%B0%9C%EB%B0%9C%EC%BB%A8%EB%B2%A4%EC%85%98.md"], ["ERD", "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE/blob/master/docs/erd.dbml"]],
    repo: "https://github.com/Likelion14th-HufsGlobal-Hackathon-team1/BE" },

  { id: "eclass", name: "e-Class 개편 기획", year: 2026, period: "2026년 11월", people: "4명", role: "기획 팀원", lead: false, ended: false, plan: true,
    event: "AI 캠퍼스 바이브코딩 경진대회 (한국외국어대학교, 네이버클라우드 주최)", bg: "#d9e0f5", wide: true, images: ["eclass-submit", "eclass-option", "eclass-grade", "eclass-edit"],
    shotNote: "기획 단계 와이어프레임 (팀 자료). 왼쪽부터 대용량 과제 제출, 과제 채점 옵션, AI 예비 채점, 채점 수정 화면입니다. 화면 속 이름과 점수는 시연용입니다.",
    summary: "한국외대 학습관리시스템 e-Class를 학생용과 교수자용으로 새롭게 바꾸는 서비스 기획",
    work: ["참가신청서의 구현 계획과 실현 가능성 작성", "3주 개발 일정과 팀원 4명의 역할 분담 계획", "교수님께 직접 메일로 요청해 인터뷰 진행", "기존 메뉴 구조 유지 등 예상되는 어려움의 대응 방안 정리"],
    lessonTitle: "기획한 기능",
    lesson: "학생용은 과제 캘린더, 강의자료 AI 번역, 복습 문제를, 교수자용은 AI 예비 채점과 점수 파일 통합을 기획했습니다. AI 채점은 근거를 보여 주고 최종 평가는 교수자가 확정하도록 계획했습니다.",
    tech: [], repo: "" },

  { id: "review-reminder", name: "전공어 복습 리마인더", year: 2026, period: "2026년 7월", people: "6명", role: "백엔드 팀원", lead: false, ended: true,
    event: "GDG on Campus HUFS 7기 여름 프로젝트", bg: "#e6dcf7", images: [],
    mini: ["표현 등록", "다음 복습일 계산", "오늘의 복습"],
    summary: "전공어 표현을 등록하면 잊어버릴 때쯤 다시 복습하게 해 주는 웹 서비스",
    ledTitle: "초반 대리 팀장으로 한 일",
    led: ["원래 팀장이 합류하기 전까지 백엔드 팀장 업무 대행", "백엔드 일정을 나누고 정리"],
    work: ["사용자, 표현, 복습 상태, 복습 기록을 다루는 ERD 설계와 표현 API 초안 작성", "표현, 복습 상태, 복습 기록 엔티티 구현", "기억한 정도에 따라 다음 복습일을 정하는 계산 로직 구현", "표현 등록, 목록, 삭제 API와 오늘의 복습 API 구현, 테스트 작성", "등록 수, 복습률, 최근 7일 기록을 보여 주는 통계 API 구현"],
    maps: [
      { title: "복습 흐름", cols: [[["1. 등록", "첫 복습을 1일 뒤로 예약"]], [["2. 오늘의 복습", "복습할 때가 된 표현 모으기"]], [["3. 평가", "기억남, 가물가물, 모름"]], [["4. 다시 예약", "1, 3, 7, 14일 간격으로 계산"]]], note: "평가 API는 다른 팀원이 만들었고, 그 안에서 쓰는 복습일 계산을 맡았습니다." }
    ],
    tech: ["Java 25", "Spring Boot 4", "Spring Data JPA", "MySQL"], repo: "" },

  { id: "boo-market", name: "Boo Market", year: 2026, period: "2026년 3월~6월", people: "6명", role: "백엔드 팀장", lead: true, ended: true,
    event: "멋쟁이사자처럼 14기 미니 프로젝트", bg: "#b9cdfb", images: ["boo-main", "boo-chat", "boo-category", "boo-write"],
    shotNote: "왼쪽부터 메인, 채팅, 카테고리 선택, 게시물 등록 화면입니다.",
    gain: "게시글 20개 조회 시 쿼리 26번 → 7번",
    summary: "한국외대 글로벌캠퍼스 학생을 위한 중고거래 서비스",
    led: ["일정 관리와 역할 분담", "API와 ERD 설계", "기능명세서 작성"],
    work: ["WebSocket 실시간 채팅 구현", "이메일 인증 메일 발송 연동", "조회수와 찜 기능 개선", "서비스 배포"],
    maps: [
      { title: "실시간 채팅 흐름", cols: [[["1. 연결", "토큰으로 사용자 확인"]], [["2. 보내기", "채팅방 번호로 메시지 전송"]], [["3. 저장", "MySQL에 메시지 기록"]], [["4. 전달", "채팅방을 구독한 화면에 바로 표시"]]], note: "WebSocket 위에서 STOMP 방식으로 메시지를 주고받습니다." }
    ],
    cases: [
      { title: "배포 환경에서 막힌 인증 메일 보내기", problem: "Railway가 메일 발송용 SMTP 포트를 막아 인증 메일을 보낼 수 없었습니다.", fix: "포트를 587에서 465로 바꾸고 시간 제한도 설정해 봤습니다. SMTP로는 풀기 어렵다고 보고, 막히지 않는 HTTPS로 보내는 SendGrid API로 바꿨습니다.", result: "막힌 포트를 쓰지 않고 메일을 보내도록 했습니다.", link: "https://github.com/Boo-Market/Boo-BE/commit/578ae11" },
      { title: "게시글 목록 조회 쿼리 줄이기", problem: "게시글마다 이미지를 따로 조회하는 N+1 쿼리가 생겼습니다.", fix: "이미지를 최대 100개 단위로 묶어 조회하도록 설정했습니다.", result: "게시글 20개를 조회할 때 이미지 조회는 20번에서 1번으로, 전체 쿼리는 26번에서 7번으로 줄었습니다.", note: "재현 테스트 기준: 게시글 100개, 카테고리 4개, H2 데이터베이스", link: "https://github.com/Boo-Market/Boo-BE/commit/8e893f4" }
    ],
    tech: ["Java", "Spring Boot", "WebSocket", "JWT", "JPA", "MySQL", "Docker"],
    repo: "https://github.com/Boo-Market/Boo-BE" },

  { id: "moas", name: "MOAS", year: 2026, period: "2026년 5월", people: "6명", role: "총괄 팀장, 백엔드 팀장", lead: true, ended: true,
    event: "멋쟁이사자처럼 14기 아이디어톤, 주제: AI로 가짜 영양제 섭취를 없앨 수 있다면?", bg: "#c9e8e2", images: ["moas-start", "moas-home", "moas-recall"],
    summary: "제품명을 검색하면 식약처 데이터로 건강기능식품인지 확인해 주는 서비스",
    led: ["전체 일정 관리와 역할 분담", "API와 ERD 설계", "기능명세서 작성"],
    work: ["건강기능식품, 일반식품 순서로 찾고 둘 다 없으면 미등록으로 알려 주는 검색 API 구현", "식약처 API 호출이 실패했을 때의 오류 응답 처리", "검색어와 무관한 결과 필터링", "서비스 배포"],
    tech: ["Java 21", "Spring Boot", "식약처 공공데이터 API", "Swagger"],
    repo: "https://github.com/LikeLionIdeathon3/BE" },

  { id: "gdgoc-dns", name: "GDGoC DNS", year: 2026, period: "2026년 2월~3월", people: "5명", role: "백엔드 팀원", lead: false, ended: true,
    event: "GDGoC 팀 프로젝트", bg: "#ffe7a8", wide: true, images: ["dns-login", "dns-signup"],
    summary: "GDG 커뮤니티의 서브도메인을 등록하고 DNS 레코드를 관리하는 서비스",
    work: ["DNS 레코드 생성, 조회, 수정, 삭제와 Cloudflare 연동", "사용자 권한 검증과 변경 이력 기록 개선"],
    tech: ["Java 21", "Spring Boot", "JPA", "MySQL", "Cloudflare API"],
    repo: "https://github.com/GDGoC-DNS/BE" },

  { id: "yogiyong-in", name: "Yogiyong-in", year: 2025, period: "2025년 7월~8월", people: "7명", role: "총괄 팀장, 백엔드 팀장", lead: true, ended: true, award: "해커톤 상위 20%",
    event: "멋쟁이사자처럼 13기 HUFS Global 해커톤", bg: "#cdeccf", images: ["yogi-start", "yogi-main", "yogi-signin"],
    summary: "관심 키워드에 맞는 축제를 AI가 추천하고 달력과 리뷰로 축제 정보를 보여주는 서비스",
    led: ["전체 일정 관리와 역할 분담", "API 설계", "기능명세서 작성"],
    work: ["회원가입, 로그인, JWT 인증 구현", "날짜별 축제 조회, 축제 상세, 인기 축제, 키워드 검색 구현", "마이페이지와 북마크 구현", "Gemini로 축제 리뷰를 요약하는 기능 구현", "리뷰 작성과 AI 축제 추천 개발 참여", "용인 축제 자료 수집", "서비스 배포"],
    cases: [
      { title: "로그인 토큰을 안전하게 전달하기", problem: "로그인 응답 본문에 토큰이 그대로 담겨 있어 탈취될 위험을 고민했습니다.", fix: "자바스크립트로 읽을 수 없는 HttpOnly 쿠키에 토큰을 담도록 바꿨습니다.", end: "아쉬운 점", result: "개발 막바지에 본문에도 토큰을 다시 넣은 채로 마쳤습니다. 다음에는 HTTPS와 쿠키 인증을 처음부터 함께 설계하려고 합니다.", link: "https://github.com/Likelion13th-HufsGlobal-Hackathon-team5/BE/commit/c12d8b6" }
    ],
    lesson: "크롤링하는 방법을 몰라 용인 축제 정보를 하나하나 직접 찾아 모은 점이 아쉬웠습니다. 다음에는 자료를 자동으로 모을 수 있도록 크롤링을 배우려고 합니다.",
    tech: ["Java 17", "Spring Boot", "Spring Security", "JWT", "JPA", "MySQL", "Gemini", "Swagger"],
    repo: "https://github.com/Likelion13th-HufsGlobal-Hackathon-team5/BE" },

  { id: "tingle", name: "Tingle", year: 2025, period: "2025년 3월~5월", people: "7명", role: "총괄 팀장, 백엔드 팀장", lead: true, ended: true,
    event: "멋쟁이사자처럼 13기 미니 프로젝트", bg: "#e2dbff", images: ["tingle-start", "tingle-main", "tingle-match"],
    summary: "한국외대 학생들이 팀을 만들어 다른 팀과 매칭하고 채팅하는 과팅 앱",
    led: ["전체 일정 관리와 역할 분담", "API와 ERD 설계", "기능명세서 작성"],
    work: ["회원가입 API 구현", "이메일 인증 요청과 확인 API 구현", "서비스 배포"], tech: ["Spring Boot"], repo: "" },

  { id: "survival-game", name: "Survival Game", year: 2025, period: "2025년 4월~5월", people: "4명", role: "팀장", lead: true, ended: false,
    event: "오픈소스SW 과목 팀 프로젝트", bg: "#ffd3c9", wide: true, images: ["game-start", "game-play", "game-levelup"],
    summary: "몰려오는 적을 상대로 살아남는 Unity 생존 게임",
    led: ["전체 일정 관리와 역할 분담", "기획과 기능 정리 문서 작성"],
    work: ["캐릭터와 몬스터 도트 그래픽 제작", "무기와 장비 기능 개발 참여", "캐릭터 변경과 게임 시간 조정"], tech: ["Unity", "C#"],
    cases: [
      { title: "고르지 않은 참여를 대화로 풀기", problem: "팀원마다 개발에 참여하는 정도가 달랐습니다.", fix: "팀장으로서 대화로 역할을 다시 나누고, 남은 개발은 팀원들과 함께 맡았습니다.", result: "게임을 완성해 발표까지 마쳤습니다." }
    ],
    repo: "https://github.com/ulwunsgo/survival-game" },

  { id: "cart-helper", name: "장바구니 보조 기획", year: 2025, period: "2025년 4월~5월", people: "6명", role: "기획 팀원", lead: false, ended: false, plan: true,
    event: "멋쟁이사자처럼 13기 아이디어톤", bg: "#fbe3c0", images: [],
    summary: "충동구매를 줄이도록 장바구니를 점검해 주는 확장 프로그램 기획",
    work: ["서비스 아이디어 회의 참여", "팀원 3명이 함께 수익화 방안 기획"],
    lessonTitle: "기획한 기능",
    lesson: "중복 상품, 예산, 감정 상태, 후회 가능성을 따져 장바구니 점수를 매기고, 비슷한 상품 묶기, 예산 초과 경고, 소비 절제 챌린지, 소비습관 리포트를 제공하도록 기획했습니다.",
    tech: [], repo: "" },

  { id: "run-with-mate", name: "Run With Mate", year: 2024, period: "2024년 7월~9월", people: "6명", role: "백엔드 팀원", lead: false, ended: true,
    event: "멋쟁이사자처럼 12기 HUFS Global 해커톤", bg: "#cfe3ff", images: ["rwm-login", "rwm-main", "rwm-pointshop"],
    summary: "친구와 함께 달리며 겨루는 운동 서비스",
    work: ["OAuth2 카카오 로그인 구현", "로그인 후 JWT 인증 연결"],
    lessonTitle: "느낀 점",
    lesson: "모든 사용자가 거치는 로그인을 맡아, 직접 만든 코드로 로그인이 됐을 때 가장 기뻤습니다. 다른 부분을 더 돕지 못한 아쉬움이 다음 프로젝트로 이어졌습니다.",
    tech: ["Java 17", "Spring Boot", "Spring Security", "OAuth2", "JWT"],
    repo: "https://github.com/Likelion12th-HufsGlobal-Hackathon-team7/BE" },

  { id: "4cuts-diary", name: "네컷일기", year: 2024, period: "2024년 5월~6월", people: "6명", role: "백엔드 팀원", lead: false, ended: true, award: "학교 최우수상",
    event: "멋쟁이사자처럼 12기 미니 프로젝트", bg: "#ffd6e3", images: ["cuts-start", "cuts-join"],
    summary: "QR코드로 인생네컷 사진을 내려받아 일기로 남기고 앨범으로 모으는 서비스",
    work: ["일기 삭제 기능 구현", "일기 데이터의 연관관계 수정"],
    tech: ["Java", "Spring Boot", "JPA", "MySQL"],
    repo: "https://github.com/hufslion-12th/team2-back" },

  { id: "burnout-log", name: "번앤아웃", year: 2024, period: "2024년 4월~5월", people: "6명", role: "기획 팀원", lead: false, ended: false, plan: true,
    event: "멋쟁이사자처럼 12기 아이디어톤", bg: "#d3ecd9", images: [],
    summary: "번아웃을 겪는 사람이 휴식과 취미를 기록하며 회복하도록 돕는 서비스 기획",
    work: ["사업화 전략 작성: 서비스 추진 계획, 주요 이용자 설정, 마케팅 계획", "아이디어 회의와 발표자료 와이어프레임 작업"],
    lessonTitle: "기획한 기능",
    lesson: "AI로 매주 번아웃 정도를 확인하고 맞춤 퀘스트를 제안하며, 휴식을 기록할 때마다 잔디가 심어지도록 기획했습니다.",
    tech: [], repo: "" }
];

// 별이 달리는 대표 프로젝트의 id
const FEATURED = ["archiv", "boo-market", "yogiyong-in"];

// 아직 비어 있는 다음 폴더. 첫 프로젝트가 나오면 PROJECTS에 넣고 여기 연도를 다음 해로 바꿉니다
const SOON = { year: 2027, label: "쌓는 중…", title: "로봇 프로젝트를 쌓는 중이에요", text: "ROKEY BOOT CAMP에서 ROS2, 컴퓨터 비전, 협동로봇을 배우고 있어요. 첫 프로젝트가 완성되면 이 폴더에 넣을게요." };

// 최신순. links는 [이름, 주소]. roles는 [역할, 한 일]이고 "역할 | 한 일" 모양으로 한 줄씩 나옵니다
const JOURNEY = [
  { when: "2026년 12월~2027년 6월", title: "ROKEY BOOT CAMP 13기", text: "두산로보틱스가 교육 과정을 설계한 AI·로보틱스 엔지니어 과정에서 ROS2, 컴퓨터 비전, 협동로봇을 배웁니다.", links: [["과정 소개", "https://dr-rokey.com/regular"]] },
  { when: "2026년", title: "멋쟁이사자처럼 대학 14기", roles: [["한국외대(글로벌) 운영진 기획부장", "Git/GitHub와 테스트 코드(JUnit5, Mockito) 세션 강의, 행사 기획과 대관"], ["중앙운영단 부의장", "매달 중앙운영단 회의와 대표회의 관리 및 진행"], ["중앙운영단 운영팀원", "전국 대표 킥오프의 AI 토크 테이블 진행, 알럼나이와 아기사자 뉴스레터 작성"]] },
  { when: "2026년", title: "한국외대 컴퓨터공학부 제44대 학생회 ENTER", roles: [["홍보부 1차장", ""]] },
  { when: "2025년 9월~2026년 8월", title: "GDG on Campus HUFS 7기", text: "멤버로 활동하며 머신러닝과 딥러닝 스터디에 참여했고, 팀 프로젝트 GDGoC DNS와 전공어 복습 리마인더의 백엔드를 개발했습니다." },
  { when: "2025년", title: "멋쟁이사자처럼 대학 13기", roles: [["한국외대(글로벌) 운영진 홍보부장", "Git/GitHub와 Spring Boot 기초 세션 강의, 인스타그램 운영"], ["중앙운영단 영상팀원", "영상 기획과 편집"]], links: [["밤샘 해커톤에 꼭 필요한 준비물은 00?", "https://www.youtube.com/shorts/uB9dH9lqkFM"]] },
  { when: "2024년", title: "멋쟁이사자처럼 대학 12기", text: "한국외대(글로벌) 아기사자로 활동하며 네컷일기로 학교 최우수상을 받았습니다." },
  { when: "2024년 3월", title: "한국외국어대학교 입학", text: "글로벌캠퍼스 글로벌자유전공학부로 입학해 컴퓨터공학부를 선택했고, ELLT를 이중전공하고 있습니다." }
];
// 공연 활동. songs에 곡을 적으면 아래에 나옵니다. 예: songs: ["곡 이름 - 가수"]
const STAGE = [
  { title: "WIZ", when: "2020~2022", text: "드럼을 처음 접한 고등학교 밴드부", songs: [] },
  { title: "일상밴드", when: "2024.11~2024.12", text: "처음 만난 사람들과 팀을 꾸려 한 번의 공연을 올리는 밴드", songs: [] },
  { title: "아웃사이더", when: "2024~2026", text: "한국외대(글로벌) 밴드부 중앙동아리", songs: [] },
  { title: "외비가디", when: "2024~현재", text: "한국외대(글로벌) 통기타 중앙동아리", songs: [] }
];
const BRIEF_STAGE = "노래와 드럼, 고등학교 밴드부부터 대학 중앙동아리까지"; // 공연을 접었을 때 보이는 요약

// 인트로를 연 뒤 이름이 기울었다가 딩딩딩 돌아오는 움직임(A+). true로 바꾸면 다시 나옵니다
const NAME_WOBBLE = false;

// 인트로를 연 뒤 울룬이가 나오는 방법: run 바로 뛰어오기, shake 사진 속 머리 위에 떨어져 탈탈탈 털고 오기, jump 머리 위에서 뽀잉 뛰고 오기, drop 하늘에서 뚝
const PAL_START = "jump";
// 마우스를 따라다니는 폴더의 이름. 버튼에 "이름 끄기"로 나옵니다
const PAL_NAME = "울룬이";
// 그 폴더가 가끔 하는 말(차례대로), 어지러울 때 하는 말, 완전히 납작해졌을 때 하는 말
const PAL_SAYS = ["GO!", "울루룰루~", "같이 가요!", "GO GO!", "울루룰루~"];
// 말하는 간격(초). 첫마디도 그다음 말도 min~max초 사이에서 무작위입니다. 마우스가 idle초 넘게 멈춰 있으면 글 읽는 중으로 보고 조용히 있습니다
const PAL_EVERY = { min: 12, max: 20, idle: 5 };
const DIZZY_SAY = "어질어질";
const FLAT_SAY = "찌부…";

// 소소한 이야기: [그림, 제목, 설명, 마우스가 있어야 하면 true, 눌렀을 때 하는 일]
const BRAGS = [
  ["name", "닉네임을 뒤집으면 이름이 돼요", "ulwunsgo를 돌리면 sunmin go. 이름에 커서를 대거나 눌러 보세요.", false, "올라가서 보기"],
  ["words", "개발자 앞의 말이 바뀌어요", "", false, "올라가서 보기"],
  ["logo", "왜 폴더일까요?", "다양한 장르를 하나에 담은 사람. 아직 열어 보지 않은 가능성도 많아요.\n울룬이 입은 세우면 sunmin의 s, 눕히면 ulwunsgo의 un이에요.", false, "올라가서 보기"],
  ["years", "프로젝트를 연도별 폴더에 담았어요", "그해에 만든 프로젝트가 폴더 밖으로 살짝 보여요.", false, "올라가서 보기"],
  ["pal", "울룬이가 따라다녀요", "ulwuns에서 나온 이름이에요.\n통통 뛰면서 가끔 말을 해요.", true, "말 걸기"],
  ["dizzy", "울룬이는 어지러움을 타요", "마우스를 마구 흔들면 어지러워하고, 꾹 누르고 있으면 찌부돼요.", true, "어지럽게 하기"],
  ["wink", "울룬이가 윙크를 해요", "누를 때마다 윙크하면서 프로젝트를 하나씩 꺼내 줘요.", false, "윙크 보기"],
];
const BRIEF_ABOUT = "백엔드, 로보틱스, 피지컬 AI"; // 소개를 접었을 때 보이는 요약
const BRIEF_SKILLS = "Java, Spring Boot, MySQL, Docker, Gemini, OpenAI"; // 기술을 접었을 때 보이는 요약
const BRIEF = "ROKEY BOOT CAMP 13기, 멋쟁이사자처럼 대학 12~14기, GDG 7기, 한국외국어대학교"; // 약력을 접었을 때 보이는 요약
