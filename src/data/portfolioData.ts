import { Project, SkillCategory, ExperienceItem, EducationItem, Certification } from '../types';

export const PROJECTS_DATA: Project[] = [
  {
    id: 'local-reservation',
    title: '로컬 비즈니스\n예약 서비스',
    category: 'Service Planning',
    badge: 'GRADE A',
    badgeType: 'primary',
    execution: '12개 기획안 → 7개 축소',
    research: '5인 인터뷰, 32명 설문',
    problem: '통합 예약 및 결제 시스템의 부재로 인한 고객 불편함.',
    solution: '리서치를 통해 실시간 소통보다 빠른 예약 확정 니즈를 발견하고 핵심 MVP 기능에 집중했습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBJfiSpvA6Zu9YITkNhu2NRMzu4FfmQlTrJGWU8rg11ovfcmk_xvmib12IkE7pisaytIpmjQ0gwzUKoVr7gOYCVCToTW7_DW1J-bUKQtB54CU__Bb52S_jK2R0dZfABMR4d0TRYOu4e1e1aDtBQL_tjVmOEWxaiyNnKTJGk_n4mSqUDRnA1EQoBAzNE2kGW7fvW3CiycRDYWAjp67TuGXv06ud8ZdJKhzjNSM2z9myCgkugSnvayd7lAU_NOi78su__ucC5smmi9AM',
    tags: ['FIGMA', 'LEAN UX', 'MVP DESIGN'],
    caseStudy: {
      summary: '소상공인 매장의 높은 노쇼 비율과 매장 방문 예약 단계에서의 유저 이탈을 해결하기 위해 개발된 린 UX 기반 로컬 서비스.',
      background: '기존 매장 방문 예약은 전화/인스타그램 DM으로 분산되어 있어 답변 대기 시간이 길어지고 고객 만족도가 저하되는 문제가 있었습니다.',
      keyDeliverables: [
        '사용자 맞춤형 실시간 미용/공방 예약 스케줄러 UI',
        '원클릭 결제 및 노쇼 방지 예약금 과금 플로우 설계',
        '소상공인 전용 간이 예약 관리 대시보드'
      ],
      userFeedback: '인터뷰 참여 소상공인의 80% 이상이 "전화 문의 대응 시간이 절반 이상 줄어들 것 같다"고 긍정적으로 평가했습니다.',
      retrospective: '초기 12개 기획안을 7개로 대폭 축소하는 커팅 과정을 거쳐 서비스 복잡도를 낮추고 사용자 경험을 명확히 정의하는 데 집중했습니다.'
    }
  },
  {
    id: 'ai-plant-care',
    title: 'AI 초보 반려식물\n케어 서비스',
    category: 'AI & UX',
    badge: '3RD PLACE',
    badgeType: 'secondary',
    role: '팀장 / 메인 기획',
    scope: '14개 → 8개 기능 축소',
    problem: '정보 과부하로 인한 초보자의 관리 주기 상실.',
    solution: '6단계 단순화 플로우를 설계하고 AI 스캐닝 기능을 최우선 순위로 배치하여 정보 탐색 비용을 혁신적으로 줄였습니다.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9LQeR-IzxUK3AFj-SS2rK2k24e9_tiTEOOBvYw0oJJUAiPmmr8a3lpgirCa-TdjmB8WcypsTDU8PxhwmudLBJDqswCXcq2uESeevKoqV_Yz68-YbQ-nECf7_2w7E2KY8j-vt3VCtaZCtuPbfi3-fG9D1RqhUXF43zIKa4gHp3ZrVZVi5ytlgvfsakbpUo0IgO_OaZIt8WxAlWQRTZP0dxshbBp_mhz_oiwF_wwNjQD6qbMnEQDeWZItqQm4Qdj7HYlq8z-DsSAyo',
    tags: ['AI UX', 'PRODUCT STRATEGY', 'SMART CARE'],
    caseStudy: {
      summary: '초보 가드너들의 식물 폐사 방지 및 스마트 진단을 위해 AI 잎 상태 스캐닝 기능을 접목한 맞춤형 케어 플랫폼.',
      background: '반려식물 인구는 급증했으나 인터넷 검색 정보가 너무 길고 파편화되어 있어 초보자들이 적절한 물주기 및 환경 조성을 놓치는 경우가 많았습니다.',
      keyDeliverables: [
        '카메라 사진 한 장으로 잎 건강 상태와 수분/햇빛 상태를 분석하는 AI 스캐닝 UI',
        '푸시 알림 기반 일별 간편 가드닝 체크리스트',
        '스마트 센서 데이터 모니터링 연동 모듈'
      ],
      userFeedback: '공모전 심사위원단으로부터 "사용자 진입장벽을 획기적으로 낮춘 AI 사용성 우수 사례"로 선정되어 3위 입상하였습니다.',
      retrospective: '단순 기술 적용에 그치지 않고 정보 과부하를 최소화하기 위해 사용자 동선을 6단계로 극단적으로 단순화한 것이 핵심 성공 요인이었습니다.'
    }
  },
  {
    id: 'career-content',
    title: '커리어 콘텐츠\n고도화 전략',
    category: 'Data & Growth',
    badge: 'INTERNSHIP CASE',
    badgeType: 'accent',
    problem: '유입 키워드 분석 결과 단순 흥미 위주 콘텐츠에서 유저의 깊이 있는 이탈률이 높았음.',
    solution: '직무별 핵심 Q&A 시리즈로 기획 방향을 전환하고 인포그래픽 중심 카드뉴스 UI를 재설계하여 저장수 및 체류 시간을 대폭 개선했습니다.',
    tags: ['DATA ANALYSIS', 'UI REDESIGN', 'CONTENT STRATEGY'],
    metrics: {
      engagementGrowth: '+68%',
      infoQuality: '15% → 40%'
    },
    caseStudy: {
      summary: 'IT 스타트업 인턴십 중 수행한 유저 데이터 기반 커리어 정보 콘텐츠 개편 및 카드뉴스 UI/UX 최적화 프로젝트.',
      background: '기존 일반 흥미성 블로그 포스팅은 체류 시간이 40초 미만으로 낮았으며 커뮤니티 재방문율 유도에 실패하고 있었습니다.',
      keyDeliverables: [
        '직무별 핵심 현직자 Q&A 시리즈 12편 기획 및 발행',
        '한눈에 들어오는 가독성 중심 카드뉴스 템플릿 표준화',
        '콘텐츠별 스크랩/공유 연동 및 퍼널 모니터링 체계 구축'
      ],
      userFeedback: '개편 후 가입 전환률 및 콘텐츠 저장량이 68% 상승하였으며 내부 팀 내 최우수 인턴십 케이스 스터디로 선정되었습니다.',
      retrospective: '정량 데이터 분석(GA4, 퍼널 지표)과 정성 인터뷰를 결합할 때 진정한 콘텐츠 기획 방향성을 발견할 수 있음을 배웠습니다.'
    }
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'planning',
    title: 'SERVICE PLANNING',
    icon: 'architecture',
    description: '요구사항 정의, 기능 우선순위 설정, 유저 플로우 및 와이어프레임 설계',
    deliverables: ['IA (정보구조도)', 'User Flow & Journey', 'Wireframe', 'PRD 문서화']
  },
  {
    id: 'research',
    title: 'USER RESEARCH',
    icon: 'groups',
    description: '정성적 인터뷰 설계, 설문조사 기반 정량 분석, 시장 및 경쟁사 분석',
    deliverables: ['사용자 페르소나', '심층 인터뷰 가이드', '설문 분석 보고서', '경쟁사 벤치마킹']
  },
  {
    id: 'management',
    title: 'MANAGEMENT',
    icon: 'tactic',
    description: '팀 일정 관리, 협업 툴 세팅, 가설 설정 및 성과 데이터 측정',
    deliverables: ['애자일 스프린트 백로그', 'Notion/Slack 도구 구축', 'OKRs & KPI 로드맵']
  },
  {
    id: 'marketing',
    title: 'MARKETING',
    icon: 'trending_up',
    description: '콘텐츠 전략 기획, 채널별 도달률 최적화, 퍼포먼스 모니터링',
    deliverables: ['콘텐츠 카피라이팅', '채널별 유입 분석', 'A/B 테스트 기획', '퍼포먼스 모니터링']
  }
];

export const TOOLS_LIST = ['FIGMA', 'NOTION', 'SLACK', 'EXCEL', 'PHOTOSHOP'];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-1',
    period: '2023.04 - 2023.12',
    role: 'IT 서비스 스타트업 기획 인턴',
    company: '플랫폼 서비스 기획팀',
    highlights: [
      '콘텐츠 마케팅 및 데이터 분석 기반의 콘텐츠 고도화 전략 수립',
      '서비스 내 신규 피드 기능에 대한 유저 리서치 및 UX 라이팅 지원'
    ],
    isCurrent: false
  },
  {
    id: 'exp-2',
    period: '2021.04 - 2022.03',
    role: '고객 지원 (CS) 파트타임',
    company: '이커머스 운영팀',
    highlights: [
      '쇼핑몰 고객 문의 대응 및 재고 관리 프로세스 전담',
      'VOC(고객의 소리)를 데이터화하여 기획팀에 전달하는 프로세스 개선 제안'
    ]
  }
];

export const EDUCATION: EducationItem = {
  school: '한국대학교',
  degree: '경영학과 학사 졸업',
  period: '2019.03 - 2023.02',
  gpa: '3.6 / 4.5'
};

export const CERTIFICATIONS: Certification[] = [
  { name: '컴퓨터활용능력 2급', issuer: '대한상공회의소' },
  { name: '워드프로세서 1급', issuer: '대한상공회의소' },
  { name: 'GTQ 1급', issuer: '한국생산성본부' },
  { name: 'PM 입문 수료', issuer: '패스트캠퍼스' }
];
