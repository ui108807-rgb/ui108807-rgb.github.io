export const filters = ['All', 'AI · PM', 'AX · Automation', 'Marketing · Data'];

export const projects = [
  {
    id: 'skt-agent-ontology',
    order: '01',
    featured: true,
    category: 'AI · PM',
    track: 'AI 온톨로지 · PM 기획',
    organization: 'SKT 1인 1 에이전트 온톨로지 프로젝트',
    title: 'SKT 에이전트 온톨로지 맵 프로젝트',
    role: 'PM (기획 · 요구사항 정의 · 온톨로지/서비스 흐름 설계 · WBS/Jira 관리)',
    metricLabel: 'KEY SCOPE',
    subtitle:
      'SKT의 사내 ‘1인 1 에이전트’ 추진으로 늘어난 에이전트의 기능 중복을 파악하고, 재사용과 운영 의사결정을 지원하는 프로젝트입니다. 임베딩 유사도로 후보를 찾고, Neo4j에 저장된 기능·업무 관계를 조회해 에이전트 간 공통점과 차이를 보여줍니다.',
    highlight:
      '임베딩 유사도 후보 탐색 + Neo4j 온톨로지 관계 기반 비교·협업 요청 흐름 기획 및 PM 리딩',
    tech: ['React', 'Spring Boot', 'LangGraph', 'PostgreSQL', 'Neo4j', 'Kubernetes'],
    metrics: [
      ['PM Lead', '기획·요구사항·온톨로지 총괄'],
      ['Vector + Neo4j', '유사 후보 탐색 · 관계 비교'],
    ],
    diagramHeading: 'AGENT ONTOLOGY MAP FLOW',
    diagramCaption: 'Omni Query → Embedding Search → Neo4j Relation Compare → Reuse & Collab',
    chapters: [
      {
        index: '01',
        title: '프로젝트 방향 및 기획 · 문제 정의와 핵심 기능 구체화',
        body: 'SKT의 사내 ‘1인 1 에이전트’ 추진으로 에이전트 수가 빠르게 늘어나면서, 유사 에이전트를 발견한 뒤에도 실제 재사용 가능 여부와 운영 영향을 판단하기 어렵다는 현장의 문제를 정의했습니다. 이를 해결하기 위해 후보 검색·기능 비교·협업 요청을 핵심 기능으로 구체화했습니다.',
        bullets: [
          '유사 에이전트 발견 이후 재사용 여부와 운영 영향을 판단하기 어려운 의사결정 병목 정의',
          '후보 검색 · 기능 비교 · 협업 요청으로 이어지는 핵심 서비스 기능 구조화',
        ],
      },
      {
        index: '02',
        title: '요구사항 정의 및 개발 범위 조율 · 사용자 시나리오 기반 우선순위 관리',
        body: '실무진과 경영진의 사용자 시나리오를 바탕으로 기능·비기능 요구사항 명세서를 작성하고, 프론트엔드(React)·백엔드(Spring Boot)·AI(LangGraph)·인프라(Kubernetes) 개발팀과 구현 범위 및 우선순위를 조율했습니다.',
        bullets: [
          '실무진(중복 탐색·비교·협업 요청) 및 경영진(현황 파악·운영 의사결정) 시나리오 기반 요구사항 명세서 작성',
          '파트별 개발팀과의 협의를 통해 구현 범위와 스프린트 우선순위 조율',
        ],
      },
      {
        index: '03',
        title: 'AI·프론트엔드 서비스 흐름 & 온톨로지 구조 설계',
        body: 'AI 비서 Omni의 자연어 질문이 유사 후보 검색과 비교 근거 조회를 거쳐 후보 카드와 비교 화면으로 이어지는 서비스 흐름을 설계하고, 단계별 필요 정보와 사용자 후속 행동을 정의했습니다. 또한 공통 기능과 부서 고유 업무를 정밀하게 비교할 수 있도록 에이전트의 기능·업무·처리 대상 간 온톨로지 관계와 데이터 항목을 구조화했습니다.',
        bullets: [
          'Omni 자연어 질의 → 임베딩 유사 후보 검색 → Neo4j 비교 근거 조회 → 후보 카드·비교 화면 → 후속 행동 흐름 설계',
          '에이전트의 기능·업무·처리 대상 간 온톨로지 관계를 구조화하고 공통 기능 vs 부서 고유 업무 비교 항목 정의',
        ],
      },
      {
        index: '04',
        title: '일정 및 업무 관리 · WBS 수립 및 Jira 기반 진척 관리',
        body: '전체 프로젝트 일정을 기준으로 WBS를 수립하고, Jira에서 파트별 이슈와 일정을 추적하며 프로젝트 진척과 리스크를 관리했습니다.',
        bullets: [
          'React · Spring Boot · LangGraph · PostgreSQL · Neo4j · Kubernetes 전 파트 통합 WBS 수립',
          'Jira 이슈 및 일정 트래킹을 통한 마일스톤 기반 프로젝트 진척 관리',
        ],
      },
    ],
  },
  {
    id: 'secure-rag',
    order: '02',
    featured: true,
    category: 'AX · Automation',
    track: '자동화 및 AX 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: '사내 보안 환경 기반 경량 LLM RAG 시스템 구축 및 검색 정확도 개선',
    role: 'AI 파이프라인 및 데이터 조회 아키텍처 설계·구축',
    subtitle:
      '정형 데이터(SQL)와 비정형 문서(Vector)를 분리 조회하는 하이브리드 RAG 아키텍처로 사내 보안 환경에서 신뢰 가능한 질의응답을 구현했습니다.',
    highlight: 'sLLM 질문 분류 라우팅 + JSON 기반 정형/비정형 분리 조회로 출처 오류율 80%p 개선',
    tech: ['Python', 'Langchain', 'RAG', 'sLLM', 'SQL', 'Vector DB'],
    metrics: [
      ['50% → 10%', '출처 오류율 개선'],
      ['SQL + Vector', '하이브리드 분리 조회'],
    ],
    diagramHeading: 'HYBRID RAG ARCHITECTURE',
    diagramCaption: 'sLLM Router → SQL Query / Vector Search → Grounded Response',
    chapters: [
      {
        index: '01',
        title: '문제 정의 · 보안 환경과 정형/비정형 혼재로 인한 환각 및 출처 오류',
        body: '사내 보안 정책상 외부 상용 API 전송이 제한된 환경에서 경량 LLM(sLLM)을 활용해야 했으며, 단일 벡터 검색만으로는 수치·집계 중심의 정형 질문과 문서 중심의 비정형 질문을 정확히 구분해 답변하기 어려웠습니다.',
        bullets: [
          '보안 환경 제약 속에서 경량 LLM 기반의 안정적 사내 질의응답 파이프라인 필요',
          '정형 지표 질문과 비정형 규정/문서 질문이 섞여 검색 출처 오류율 50% 수준 발생',
        ],
      },
      {
        index: '02',
        title: '아키텍처 설계 · sLLM 질문 분류기 및 SQL/벡터 분리 RAG 구현',
        body: '데이터 특성에 맞춰 조회 경로를 이원화했습니다. sLLM이 사용자 질문 의도를 분류해 구조화된 JSON을 출력하고, 이에 따라 정형 데이터는 SQL 조회로, 비정형 문서는 벡터 검색으로 분기 실행하도록 설계했습니다.',
        bullets: [
          '정형·비정형 데이터 특성에 맞춰 SQL 조회와 벡터 검색을 분리한 RAG 파이프라인 설계',
          'sLLM의 질문 분류 역할을 명확히 정의하고 JSON 기반 데이터 조회 구조 구현',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · 실무 질의 테스트 기준 출처 오류율 50% → 10%',
        body: '분리 조회와 구조화된 라우팅을 통해 답변 근거의 정확도를 크게 높였으며, 현업 구성원이 보안 걱정 없이 사내 데이터를 빠르게 탐색할 수 있는 기반을 마련했습니다.',
        bullets: ['실무 질의 테스트 기준 출처 오류율 50% → 10% 개선'],
      },
    ],
  },
  {
    id: 'monthly-automation',
    order: '03',
    featured: true,
    category: 'AX · Automation',
    track: '자동화 및 AX 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: '마케팅 월마감 데이터 자동화 구축 프로젝트',
    role: '데이터 파이프라인 및 자동화 아키텍처 설계·구현',
    subtitle:
      'n8n의 시각적 오케스트레이션과 FastAPI 가공 서버를 결합하고 Docker로 사내 인트라넷에 배포해, 비전공자도 운영 가능한 자동화 구조를 구축했습니다.',
    highlight: 'n8n + FastAPI + Docker 기반 사내 인트라넷 배포로 월마감 보고서 작성 4시간 → 5분 단축',
    tech: ['Python', 'FastAPI', 'n8n', 'Docker'],
    metrics: [
      ['4시간 → 5분', '월마감 보고서 작성 시간'],
      ['No-Code + API', '비전공자 유지보수 가능'],
    ],
    diagramHeading: 'WORKFLOW ORCHESTRATION',
    diagramCaption: 'Raw Data → n8n Visual Flow → FastAPI Processing → Docker Intranet',
    chapters: [
      {
        index: '01',
        title: '문제 정의 · 매월 반복되는 수작업 정산과 높은 인적 오류 리스크',
        body: '매월 마케팅 월마감 시 여러 소스의 데이터를 수기로 취합·정제해 보고서를 작성하는 데 평균 4시간 이상이 소요되었으며, 특정 담당자만 로직을 이해하는 구조로 인해 운영 연속성에 한계가 있었습니다.',
        bullets: [
          '복수 채널 실적 데이터 수기 취합 및 가공에 월 4시간 이상 반복 투입',
          '코드 기반 스크립트만으로는 비전공 팀원이 흐름을 파악·수정하기 어려움',
        ],
      },
      {
        index: '02',
        title: '아키텍처 설계 · n8n 시각적 흐름 + FastAPI 가공 로직 + Docker 배포',
        body: '전체 워크플로우는 n8n으로 시각화해 흐름을 직관적으로 관리하고, 복잡한 데이터 정제·변환 연산은 Python FastAPI 서비스로 모듈화했습니다. 완성된 파이프라인은 Docker 컨테이너로 패키징해 사내 인트라넷에 안정적으로 배포했습니다.',
        bullets: [
          'n8n 기반 시각적 데이터 파이프라인과 FastAPI 기반 데이터 가공 로직 설계·구현',
          '비전공자도 직접 데이터 흐름을 파악하고 유지보수할 수 있는 운영 구조 구축',
          'Docker 기반 사내 인트라넷 배포로 보안과 실행 환경 일관성 확보',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · 월마감 보고서 작성 시간 4시간 → 5분 단축',
        body: '반복 정산 업무를 5분 이내의 자동 실행 프로세스로 전환하여 팀 리소스를 전략 업무로 재배치하고 마감 정확도를 표준화했습니다.',
        bullets: ['월마감 보고서 작성 시간 4시간 → 5분 단축 (약 98% 절감)'],
      },
    ],
  },
  {
    id: 'gas-utm',
    order: '04',
    featured: false,
    category: 'AX · Automation',
    track: '자동화 및 AX 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: 'Google Apps Script 기반 UTM 파라미터 자동 생성 도구 개발',
    role: 'UTM 자동 생성 스크립트 기획 및 개발',
    subtitle:
      '매일 수기로 입력하던 광고 추적용 UTM 파라미터를 Google 시트 기반 자동 완성 도구로 표준화해 휴먼 에러를 제거했습니다.',
    highlight: 'Google 시트 규칙 기반 자동 생성으로 오기입 차단 및 일평균 작업 시간 50% 단축',
    tech: ['Google Apps Script', 'JavaScript', 'Google Sheets'],
    metrics: [
      ['100분 → 50분', '일평균 작업 시간 (50%↓)'],
      ['0 Error', 'UTM 규칙 표준화'],
    ],
    diagramHeading: 'APPS SCRIPT AUTOMATION',
    diagramCaption: 'Campaign Inputs → Validation Rules → Auto-Generated Tracking URL',
    chapters: [
      {
        index: '01',
        title: '문제 정의 · 수기 UTM 입력으로 인한 데이터 누락 및 반복 시간 소모',
        body: '매일 신규 광고 캠페인 세팅마다 URL 파라미터를 수작업으로 조합하면서 오타, 대소문자 불일치, 누락이 발생해 추후 유입 분석 정합성을 해치고 있었습니다.',
        bullets: [
          '수기 작성에 따른 파라미터 오기입 및 애널리틱스 데이터 유실 위험',
          '반복적인 링크 생성·검수 작업에 일평균 100분 소요',
        ],
      },
      {
        index: '02',
        title: '해결 전략 · Google Apps Script 기반 규칙 검증 및 자동 생성 구현',
        body: '실무자가 가장 익숙한 Google Sheets 환경에 Apps Script를 결합하여 매체·캠페인·소재 정보만 선택하면 정해진 네이밍 규칙에 따라 추적 URL이 즉시 생성되도록 구현했습니다.',
        bullets: [
          '매일 수기로 작성하던 광고 유입 추적용 UTM 파라미터를 Google 시트로 자동 생성 구현',
          '정해진 규칙에 따라 추적 링크가 자동 완성되게 표준화하여 오기입·데이터 누락 방지',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · 일평균 작업 시간 100분 → 50분 (50% 단축)',
        body: '캠페인 세팅 속도를 2배로 높이는 동시에, 일관된 UTM 데이터 체계를 확보해 후속 BigQuery 분석과 자동화 리포팅의 품질 기반을 다졌습니다.',
        bullets: ['일평균 작업 시간 100분에서 50분으로 50% 단축'],
      },
    ],
  },
  {
    id: 'geo-schema',
    order: '05',
    featured: false,
    category: 'Marketing · Data',
    track: '마케팅 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: 'AI 검색 노출 확대를 위한 웹 데이터 구조화(GEO) 프로젝트',
    role: '웹 데이터 구조화 설계 및 태그 적용·배포',
    subtitle:
      '생성형 AI 검색엔진이 교육 상품과 브랜드 강점을 정확히 이해하도록 GTM으로 구조화 데이터를 직접 설계·배포해 AI 유입 성장을 견인했습니다.',
    highlight: '개발팀 검수 기준 GTM 구조화 태그 직접 배포로 AI 검색 자연유입 +120% 및 첫 매출 전환',
    tech: ['GEO', 'GTM', 'Structured Data', 'JSON-LD'],
    metrics: [
      ['+120%', 'AI 검색 자연유입 (MoM)'],
      ['첫 매출 전환', 'AI 채널 실질 성과'],
    ],
    diagramHeading: 'GEO DATA STRUCTURING',
    diagramCaption: 'Product & FAQ → GTM Schema Tag → AI Search Citation & Revenue',
    chapters: [
      {
        index: '01',
        title: '배경 · AI 검색 패러다임 변화에 맞춘 정보 구조화 필요성',
        body: '사용자들이 생성형 AI 검색을 통해 교육 상품을 탐색하는 비중이 커짐에 따라, AI 크롤러가 자사 상품 정보와 FAQ를 명확히 파싱·인용할 수 있는 데이터 구조가 필요했습니다.',
        bullets: [
          '비구조화된 웹 페이지 텍스트만으로는 AI 검색 결과 내 정확한 상품 추천 및 인용 한계',
        ],
      },
      {
        index: '02',
        title: '실행 · 상품·FAQ 구조화 설계 및 GTM 직접 배포',
        body: '자사 핵심 교육 상품과 FAQ 데이터를 스키마 표준에 맞춰 구조화하고, 개발팀 검수 기준을 충족하는 형태로 Google Tag Manager(GTM)를 통해 직접 태그를 구현·배포했습니다.',
        bullets: [
          'AI 검색엔진이 자사 교육 상품과 브랜드 강점을 정확히 인식하도록 상품·FAQ 정보 구조화',
          '개발팀 검수 기준에 맞춰 GTM으로 구조화 태그를 직접 구현하고 웹사이트에 배포',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · AI 검색 자연유입 전월 대비 120% 증가 및 첫 매출 전환',
        body: '기술적 GEO 적용이 단순 노출 증가에 그치지 않고 AI 검색 채널을 통한 첫 실질 매출 전환으로 이어졌습니다.',
        bullets: ['AI 검색을 통한 자연유입 전월 대비 120% 증가 및 첫 매출 전환 달성'],
      },
    ],
  },
  {
    id: 'bigquery-cpa',
    order: '06',
    featured: false,
    category: 'Marketing · Data',
    track: '마케팅 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: 'BigQuery 유입 경로 분석을 통한 광고 타깃 중복 제거 및 비용 절감',
    role: '광고 유입 데이터 분석 및 타깃팅 재설계',
    subtitle:
      '방문 쿠키와 접속 시간 로그를 BigQuery로 교차 분석해 매체 간 타깃 중복 구간을 규명하고, 타깃 구조 재설계로 CPA를 15% 절감했습니다.',
    highlight: '쿠키·접속시간 BigQuery 교차 분석으로 검색광고-PMax 중복 제거 및 전체 CPA 15% 절감',
    tech: ['BigQuery', 'SQL', 'Google Ads', 'Attribution'],
    metrics: [
      ['CPA -15%', '전체 캠페인 전환당 비용'],
      ['BigQuery', '쿠키·타임스탬프 교차 분석'],
    ],
    diagramHeading: 'ATTRIBUTION & DEDUPLICATION',
    diagramCaption: 'Cookie & Timestamp Logs → BigQuery Overlap Detection → CPA -15%',
    chapters: [
      {
        index: '01',
        title: '문제 정의 · 매체별 리포트만으로 보이지 않는 캠페인 간 타깃 잠식',
        body: '매체 관리 화면의 개별 성과만으로는 구글 검색광고와 퍼포먼스 맥스(PMax) 캠페인이 동일 사용자에게 중복 노출되며 예산을 비효율적으로 소진하는 현상을 확인하기 어려웠습니다.',
        bullets: [
          '동일 고객 여정에 복수 캠페인이 중복 과금되는 카니발리제이션 의심 구간 발생',
        ],
      },
      {
        index: '02',
        title: '데이터 분석 · BigQuery 기반 방문 쿠키·접속 시간 교차 검증',
        body: '자사 사이트 방문 쿠키와 접속 시간 로그를 BigQuery에서 SQL로 교차 분석해 실제 고객의 다중 유입 경로를 추적하고, 검색광고와 PMax 간 중복 타깃팅 구간을 정량적으로 특정했습니다.',
        bullets: [
          '자사 사이트 방문 쿠키와 접속 시간 데이터를 BigQuery로 교차 분석해 실제 고객 유입 경로 파악',
          '구글 검색광고와 퍼포먼스 맥스(PMax) 캠페인의 중복 노출 예산 낭비 구간 발견',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · 전체 캠페인 전환당 비용(CPA) 15% 절감',
        body: '매체 간 중복 타깃을 제외하고 타깃 구조를 재설계하여 동일 예산 대비 더 높은 전환 효율을 확보했습니다.',
        bullets: ['매체 간 중복 타깃 제외 및 타깃 구조 재설계로 전체 캠페인 CPA 15% 절감'],
      },
    ],
  },
  {
    id: 'gtm-meta-pixel',
    order: '07',
    featured: false,
    category: 'Marketing · Data',
    track: '마케팅 업무',
    organization: '해커스 교육그룹 · 마케팅팀',
    title: 'GTM·Meta 픽셀 연동을 통한 이벤트 전환 추적 개선',
    role: '웹 전환 추적 설계 및 광고 픽셀 연동',
    subtitle:
      '이벤트 페이지 내 사용자 행동과 실제 신청 시점을 정밀 추적해 Meta 광고 알고리즘 학습 품질을 높이고 신청자 수 1,200% 증가를 달성했습니다.',
    highlight: 'GTM 맞춤 이벤트 + Meta 픽셀 시그널 최적화로 이벤트 신청자 수 1,200% 증가',
    tech: ['GTM', 'Meta Pixel', 'Event Tracking', 'Conversion API'],
    metrics: [
      ['+1,200%', '이벤트 신청자 수 증가'],
      ['GTM + Pixel', '정밀 전환 시그널 연동'],
    ],
    diagramHeading: 'CONVERSION SIGNAL LOOP',
    diagramCaption: 'User Action → GTM Custom Event → Meta Pixel Optimization → +1,200%',
    chapters: [
      {
        index: '01',
        title: '문제 정의 · 부정확한 전환 측정으로 인한 광고 머신러닝 학습 저하',
        body: '단순 페이지 뷰 위주의 트래킹으로는 실제 이벤트 신청 의도를 가진 핵심 전환 행동이 광고 매체에 정확히 전달되지 않아, 광고 알고리즘이 고가치 타깃을 학습하는 데 한계가 있었습니다.',
        bullets: [
          '이벤트 페이지 내 실제 신청 행동 시점에 대한 세밀한 전환 시그널 부재',
        ],
      },
      {
        index: '02',
        title: '해결 전략 · GTM 맞춤 이벤트 설계 및 Meta 픽셀 고도화 연동',
        body: 'GTM을 통해 이벤트 페이지 내 사용자 핵심 행동과 신청 완료 시점을 정밀하게 측정하도록 맞춤 이벤트를 구성하고, 이를 Meta 픽셀과 연동해 광고 알고리즘이 신청 가능성이 높은 모수를 학습하도록 개선했습니다.',
        bullets: [
          '이벤트 페이지에서 고객의 행동과 신청 시점을 정확히 측정하도록 GTM 맞춤 이벤트 설정',
          '수집된 전환 데이터를 Meta 픽셀과 연동해 신청 가능성이 높은 고객군 학습 최적화',
        ],
      },
      {
        index: '03',
        title: '비즈니스 임팩트 · 이벤트 신청자 수 1,200% 증가 달성',
        body: '정제된 전환 데이터를 기반으로 광고 입찰 및 타깃팅이 최적화되면서 이벤트 신청자 수가 1,200% 증가하는 성과를 거두었습니다.',
        bullets: ['개선된 전환 데이터를 바탕으로 광고를 최적화해 이벤트 신청자 수 1,200% 증가 달성'],
      },
    ],
  },
];
