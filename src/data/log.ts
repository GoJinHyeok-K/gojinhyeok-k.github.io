import type { Series } from '../lib/posts';

// 날짜별 일지. 커밋과 작업 기록으로 확인한 날짜만 적음. 새 일은 맨 아래에 추가
export interface Entry {
  date: string; // YYYY-MM-DD
  text: string;
  series?: Series; // 비우면 수익화
  link?: string; // 자세히 적은 글의 위치
}

const all: Entry[] = [
  { date: '2025-12-10', text: 'AI가 종목을 고르게 하면 어떨까 하는 생각으로 주식 프로젝트를 시작했습니다.', link: '/posts/01-why-stock/' },
  { date: '2026-01-06', text: '어떤 기술로 만들지 정하기 시작했습니다. Go와 Python이 후보에 올랐습니다.', link: '/posts/01-why-stock/#study' },
  { date: '2026-01-11', text: '개발에 쓸 우분투를 가상 머신에 설치했습니다.' },
  { date: '2026-03-09', text: 'stock-ai 저장소를 만들고 첫 커밋을 올렸습니다.', link: '/posts/01-why-stock/#year' },
  { date: '2026-04-07', text: 'Next.js와 React 프로젝트를 만들고 Docker를 설정했습니다.' },
  { date: '2026-04-26', text: '전 종목의 일별 주가를 받는 수집기를 만들었습니다.' },
  { date: '2026-05-25', text: '뉴스 수집을 붙이고, 매일 정해진 시간에 자동으로 돌게 했습니다.' },
  { date: '2026-05-28', text: '뉴스가 좋은 내용인지 나쁜 내용인지 AI로 분류했습니다.' },
  { date: '2026-07-06', text: '학습 데이터에 시험 기간의 주가가 섞이던 문제를 고쳤습니다.', link: '/posts/03-stock-ai-retrospective/#split' },
  { date: '2026-07-10', text: '전자공시(DART)에서 2,657개 종목의 재무제표를 받았습니다.' },
  { date: '2026-07-13', text: 'Spring Cloud Gateway로 모든 요청이 지나는 입구를 만들었습니다.', link: '/posts/02-choosing-tools/#gateway' },
  { date: '2026-07-14', text: '외국인과 기관의 매매, 공매도 데이터를 받기 시작했습니다.' },
  { date: '2026-07-15', text: '환율과 금리 같은 경제 지표 수집을 더했습니다.' },
  { date: '2026-07-28', text: 'JWT 로그인을 만들었습니다. 로그아웃하면 토큰이 끊기도록 Redis에 저장했습니다.', link: '/posts/02-choosing-tools/#token' },
  { date: '2026-07-30', text: '액면병합이 반영되지 않은 주가를 발견해, 전 종목 주가를 다른 출처에서 다시 받았습니다.', link: '/posts/03-stock-ai-retrospective/#price' },
  { date: '2026-08-04', text: '모델을 고르는 기준을 전체 점수에서 날짜별 점수로 바꿨습니다.', link: '/posts/03-stock-ai-retrospective/#auc' },
  { date: '2026-08-04', text: '학습 기간을 2019년까지 늘린 결과와 비교해, 2021년부터로 정했습니다.', link: '/posts/03-stock-ai-retrospective/#more-data' },
  { date: '2026-08-13', text: '빠진 거래일을 다시 받을 수 있게 지수 수집기를 고쳤습니다.', link: '/posts/03-stock-ai-retrospective/#missing' },
  { date: '2026-11-08', text: '실제로 살 수 있는 조건으로 다시 채점하고 코스피와 비교했습니다.', link: '/posts/03-stock-ai-retrospective/#real' },
  { date: '2026-12-03', text: 'stock-ai에서 배운 것을 정리하고 새 프로젝트를 시작했습니다.', link: '/posts/04-q-engine/' },
  { date: '2026-12-05', text: 'Q-Engine 저장소를 만들었습니다.' },
  { date: '2026-12-13', text: '개발 환경을 WSL2로 옮기고 전체 작업 순서를 정했습니다.' },
  { date: '2026-12-21', text: 'Q-Engine 웹 화면의 기준 디자인을 정했습니다.', link: '/posts/04-q-engine/#replay' },
  { date: '2026-12-22', text: '서버를 세 개로 나누고 보안과 운영 기준을 정했습니다.', link: '/posts/04-q-engine/#servers' },
  { date: '2026-12-24', text: 'AI에게 실적 발표 720개를 읽히고 채점했습니다.', link: '/posts/05-reading-test/#result' },
  { date: '2026-12-24', text: '투자 규칙 시험이 632번째까지 왔습니다.', link: '/posts/04-q-engine/#result' },
  { date: '2026-12-24', text: '이 블로그를 열었습니다.' },
];

export const getLog = (series: Series): Entry[] => all.filter((e) => (e.series ?? 'money') === series);

// 달마다 묶은 일지. 최근 달과 최근 날짜가 위로 옴
export const months = (log: Entry[]): { name: string; days: { day: string; entry: Entry }[] }[] => {
  const map = new Map<string, { day: string; entry: Entry }[]>();
  for (const entry of log.toReversed()) {
    const [year, month, day] = entry.date.split('-').map(Number);
    const name = `${year}년 ${month}월`;
    map.set(name, [...(map.get(name) ?? []), { day: `${day}일`, entry }]);
  }
  return [...map].map(([name, days]) => ({ name, days }));
};
