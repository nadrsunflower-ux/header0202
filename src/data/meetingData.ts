// 생일이벤트팀 월별 매출 데이터
export const birthdayEventMonthlyData = [
  { month: "1월", sales: 2600, fill: "#d946ef" },
  { month: "2월", sales: 1600, fill: "#e879f9" },
  { month: "3월", sales: 1800, fill: "#f0abfc" },
  { month: "4월", sales: 970, fill: "#f5d0fe" },
  { month: "5월", sales: 1700, fill: "#e879f9" },
  { month: "6월", sales: 1400, fill: "#f0abfc" },
  { month: "7월", sales: 2000, fill: "#d946ef" },
  { month: "8월", sales: 3400, fill: "#c026d3" },
  { month: "9월", sales: 1200, fill: "#f0abfc" },
  { month: "10월", sales: 1700, fill: "#e879f9" },
  { month: "11월", sales: 700, fill: "#f5d0fe" },
  { month: "12월", sales: 850, fill: "#f5d0fe" },
];

// 생일이벤트팀 분기별 KPI
export const birthdayEventQuarterlyKPI = [
  { quarter: "1분기", target: 6100, previous: 6000, months: "1~3월" },
  { quarter: "2분기", target: 4200, previous: 4070, months: "4~6월" },
  { quarter: "3분기", target: 6800, previous: 6800, months: "7~9월" },
  { quarter: "4분기", target: 3500, previous: 3250, months: "10~12월" },
];

// 인스타그램 팔로워 KPI
export const instagramFollowerKPI = [
  { quarter: "1분기", target: 3800, current: 3541 },
  { quarter: "2분기", target: 5000, current: null },
  { quarter: "3분기", target: 7000, current: null },
  { quarter: "4분기", target: 10000, current: null },
];

// 인스타그램 릴스 KPI
export const instagramReelsKPI = [
  { quarter: "1분기", goal: "10만 뷰 이상 릴스 1건" },
  { quarter: "2분기", goal: "10만 뷰 이상 릴스 1건" },
  { quarter: "3분기", goal: "월 평균 조회수 5만 회" },
  { quarter: "4분기", goal: "월 평균 조회수 5만 회" },
];

// 유튜브 KPI
export const youtubeKPI = [
  { quarter: "1분기", subscribers: "-", watchTime: "-", shorts: "-" },
  { quarter: "2분기", subscribers: "100명+", watchTime: "-", shorts: "-" },
  { quarter: "3분기", subscribers: "300명+", watchTime: "2000시간+", shorts: "200만 회+" },
  { quarter: "4분기", subscribers: "500명+", watchTime: "3000시간+", shorts: "300만 회+" },
];

// 오프라인 매장 월별 매출
export const offlineStoreMonthlyData = [
  { month: "4월", sales: 12 },
  { month: "5월", sales: 330 },
  { month: "6월", sales: 250 },
  { month: "7월", sales: 1520 },
  { month: "8월", sales: 2240 },
  { month: "9월", sales: 1350 },
  { month: "10월", sales: 1040 },
  { month: "11월", sales: 890 },
  { month: "12월", sales: 1200 },
  { month: "1월", sales: 2400 },
];

// 오프라인 매장 분기별 KPI
export const offlineStoreQuarterlyKPI = [
  { quarter: "1분기", target: "2월 신청 매출 1800만 원 이상" },
  { quarter: "2분기", target: "월 평균 매출 1200만 원 이상" },
  { quarter: "3분기", target: "월 평균 매출 1800만 원 이상" },
  { quarter: "4분기", target: "월 평균 매출 1200만 원 이상" },
];

// 온라인 매장 KPI
export const onlineStoreKPI = {
  quarter: "2분기",
  target: "총 매출 1500만 원 이상",
  note: "3~4분기 KPI는 오픈 후 현황 보고 판단",
};

// 류다혜 역할
export const ryuDahyeRole = {
  name: "류다혜",
  team: "생일이벤트팀",
  mainResponsibility: "생일이벤트 기획 및 진행",
  authorities: [
    "자체 생일이벤트 기획 및 진행에 수반되는 전 과정",
    "한도 내 디피 물품 구매",
    "미디어아트 및 디피 스케줄링",
  ],
  reportingLines: [
    {
      task: "자체 생일 이벤트 및 작업 마감 기한 스케줄링",
      reportTo: "유선화",
      note: "별도의 직원 권한 없음 / 상황에 따라 필요하다고 판단 또는 요청 시 조율",
    },
    {
      task: "자체 생일 이벤트 컴플레인(저격, 저작권 등 문제 발생 시)",
      reportTo: "유선화",
      note: "선 보고 후 대응 / 발생 시 근무시간과 상관없이 공유",
    },
    {
      task: "자체 생일 이벤트 예산 심의",
      reportTo: "이동주, 유선화",
      note: "기준(건별 15만 원 미만) 안에서 자율 진행 / 이벤트별 예산표 정리하여 공유",
    },
  ],
};

// 김정연 역할
export const kimJungyeonRole = {
  name: "김정연",
  team: "마케팅팀",
  mainResponsibility: "전사 마케팅 전략 수립 및 실행",
  subNote: "네안데르 기업이 하는 모든 마케팅 활동 전부 포함",
  workStyle: {
    topDown: "목표와 방향 제시",
    bottomUp: "실행 전략과 방안 제시",
  },
  authorities: [
    "기획 및 실행 방식 자유로움",
    "예산 필요 시 서류화하여 유선화에게 요청 / 검토 후 승인",
  ],
  campaignProcess: [
    "방향성 정립 회의",
    "기획",
    "기획 회의",
    "실행",
    "결과물 및 집행 회의",
    "집행",
  ],
  reportingLines: [
    {
      task: "근무 스케줄링",
      reportTo: "유선화",
      note: "주 5회 근무 (목, 토 휴무) / 특이사항 발생 시 보고",
      subNote: "이후 유선화가 유재영에게 승인 또는 조율 요청",
    },
  ],
};

// 팀 멤버 정보
export const teamMembers = {
  birthdayEventTeam: ["류다혜", "이동주", "유선화"],
  marketingTeam: ["김정연", "유선화"],
};
