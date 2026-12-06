export const pillars = [
  {
    number: '01',
    title: 'HYBRID AI & RAG',
    description:
      '보안 환경과 데이터 성격(정형 SQL · 비정형 Vector)을 분리 설계해 환각과 출처 오류를 줄이는 실무형 AI 파이프라인을 구축합니다.',
  },
  {
    number: '02',
    title: 'PRAGMATIC AUTOMATION',
    description:
      'n8n, FastAPI, Docker, Apps Script 등 상황에 맞는 도구로 현업 팀원 모두가 이해하고 유지보수할 수 있는 자동화 시스템을 만듭니다.',
  },
  {
    number: '03',
    title: 'DATA-DRIVEN VALUE',
    description:
      'BigQuery 로그 분석, GTM/Meta 픽셀 전환 추적, GEO 데이터 구조화를 통해 측정 가능한 비즈니스 성과(CPA 절감·유입·매출 전환)로 연결합니다.',
  },
];

export const careerExperiences = [
  {
    period: 'SKT 에이전트 온톨로지 맵 프로젝트',
    title: 'AI 에이전트 중복·재사용 온톨로지 맵 서비스 PM',
    role: 'PM · 기획 · 요구사항 정의 · 온톨로지/서비스 흐름 설계 · WBS/Jira',
    summary:
      '사내 ‘1인 1 에이전트’ 추진으로 늘어난 에이전트의 중복 파악과 재사용·운영 의사결정을 지원하는 서비스 총괄 기획. Omni 자연어 질문부터 임베딩 유사 후보 검색, Neo4j 온톨로지 기반 비교 화면·협업 요청 흐름을 설계하고, React·Spring Boot·LangGraph·PostgreSQL·Neo4j·Kubernetes 개발 범위를 조율 및 Jira/WBS로 진척 관리.',
    badge: 'PM · Neo4j · LangGraph · Spring Boot · React · K8s',
    projectId: 'skt-agent-ontology',
  },
  {
    period: '해커스 교육그룹 · 마케팅팀',
    title: 'AX · 업무 자동화 시스템 구축',
    role: 'AI 파이프라인 · 데이터 자동화 설계 및 구현',
    summary:
      '사내 보안 환경 기반 경량 LLM RAG 구축(출처 오류율 50%→10%), n8n·FastAPI·Docker 기반 월마감 자동화(4시간→5분), Google Apps Script UTM 자동화 도구 개발(일평균 50% 단축).',
    badge: '오류율 50%→10% · 월마감 4시간→5분',
    projectId: 'secure-rag',
  },
  {
    period: '해커스 교육그룹 · 마케팅팀',
    title: '데이터 분석 · GEO · 전환 최적화',
    role: '데이터 구조화 · BigQuery 분석 · 트래킹 설계',
    summary:
      'AI 검색 대응 웹 데이터 구조화(GEO)로 자연유입 +120% 및 첫 매출 전환, BigQuery 쿠키 교차 분석으로 CPA 15% 절감, GTM·Meta 픽셀 연동으로 이벤트 신청자 1,200% 증가.',
    badge: 'AI 유입 +120% · CPA -15% · 신청 +1,200%',
    projectId: 'geo-schema',
  },
];

export const skillGroups = [
  {
    category: 'CORE & AI',
    items: ['Python', 'JAVA', 'Langchain', 'LangGraph', 'RAG', 'sLLM Routing', 'Prompt & JSON Structuring'],
  },
  {
    category: 'SERVICE · DATA · INFRA',
    items: [
      'Spring Boot',
      'FastAPI',
      'React',
      'n8n',
      'PostgreSQL',
      'Neo4j',
      'Docker',
      'Kubernetes',
      'Google Apps Script',
      'SQL',
    ],
  },
  {
    category: 'PM & PLANNING',
    items: ['Service Planning', 'Requirements Spec', 'Ontology Modeling', 'Service Flow Design', 'WBS · Jira'],
  },
  {
    category: 'DATA & GROWTH TECH',
    items: ['BigQuery', 'GTM (Google Tag Manager)', 'GEO / JSON-LD', 'Meta Pixel'],
  },
];
