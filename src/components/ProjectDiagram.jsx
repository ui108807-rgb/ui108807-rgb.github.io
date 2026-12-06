/**
 * Renders crisp architectural flow diagrams for each portfolio project
 * in the Forest (#2F4A3A) & Cream (#F3EBDD) editorial palette.
 */
export default function ProjectDiagram({ id, compact = false }) {
  const height = compact ? 185 : 270;

  if (id === 'skt-agent-ontology') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="SKT 에이전트 온톨로지 맵 서비스 흐름 다이어그램">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="20" y="96" width="120" height="88" fill="#FAF6EE" />
          <rect x="172" y="42" width="144" height="76" fill="#2F4A3A" />
          <rect x="172" y="162" width="144" height="76" fill="#FAF6EE" />
          <rect x="352" y="96" width="136" height="88" fill="#2F4A3A" />
          <rect x="520" y="96" width="100" height="88" fill="#1B2820" />
          <polyline points="140,126 156,126 156,80 172,80" fill="none" />
          <polyline points="140,154 156,154 156,200 172,200" fill="none" />
          <polyline points="316,80 334,80 334,126 352,126" fill="none" />
          <polyline points="316,200 334,200 334,154 352,154" fill="none" />
          <line x1="488" y1="140" x2="520" y2="140" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="80" y="134">OMNI QUERY</text>
          <text x="80" y="152" fontSize="9" fill="#4C5A51">자연어 질문 · React</text>
          <text x="244" y="76" fill="#F3EBDD">VECTOR SEARCH</text>
          <text x="244" y="94" fontSize="9" fill="#A6C4B0">임베딩 유사 후보 탐색</text>
          <text x="244" y="196">NEO4J ONTOLOGY</text>
          <text x="244" y="214" fontSize="9" fill="#4C5A51">기능·업무·대상 관계</text>
          <text x="420" y="134" fill="#F3EBDD">COMPARE VIEW</text>
          <text x="420" y="152" fontSize="9" fill="#A6C4B0">공통·고유 업무 비교</text>
          <text x="570" y="132" fill="#A6C4B0">DECISION</text>
          <text x="570" y="152" fill="#F3EBDD" fontSize="11">재사용 · 협업</text>
        </g>
      </svg>
    );
  }

  if (id === 'secure-rag') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="경량 LLM 하이브리드 RAG 아키텍처 다이어그램">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="24" y="102" width="118" height="76" fill="#FAF6EE" />
          <rect x="184" y="102" width="132" height="76" fill="#2F4A3A" />
          <rect x="366" y="34" width="124" height="76" fill="#FAF6EE" />
          <rect x="366" y="168" width="124" height="76" fill="#FAF6EE" />
          <rect x="522" y="102" width="96" height="76" fill="#1B2820" />
          <line x1="142" y1="140" x2="184" y2="140" />
          <polyline points="316,124 342,124 342,72 366,72" fill="none" />
          <polyline points="316,156 342,156 342,206 366,206" fill="none" />
          <polyline points="490,72 506,72 506,124 522,124" fill="none" />
          <polyline points="490,206 506,206 506,156 522,156" fill="none" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="83" y="135">USER QUERY</text>
          <text x="83" y="153" fontSize="9" fill="#4C5A51">사내 보안 환경</text>
          <text x="250" y="132" fill="#F3EBDD">sLLM ROUTER</text>
          <text x="250" y="150" fontSize="9" fill="#A6C4B0">질문 분류 / JSON</text>
          <text x="428" y="68">SQL QUERY</text>
          <text x="428" y="86" fontSize="9" fill="#4C5A51">정형 데이터</text>
          <text x="428" y="202">VECTOR RAG</text>
          <text x="428" y="220" fontSize="9" fill="#4C5A51">비정형 문서</text>
          <text x="570" y="134" fill="#A6C4B0">ERROR</text>
          <text x="570" y="154" fill="#F3EBDD" fontSize="12">50%→10%</text>
        </g>
      </svg>
    );
  }

  if (id === 'monthly-automation') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="마케팅 월마감 데이터 자동화 파이프라인">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="26" y="96" width="114" height="88" fill="#FAF6EE" />
          <rect x="178" y="96" width="124" height="88" fill="#2F4A3A" />
          <rect x="340" y="96" width="124" height="88" fill="#FAF6EE" />
          <rect x="502" y="96" width="112" height="88" fill="#1B2820" />
          <line x1="140" y1="140" x2="178" y2="140" />
          <line x1="302" y1="140" x2="340" y2="140" />
          <line x1="464" y1="140" x2="502" y2="140" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="83" y="134">RAW DATA</text>
          <text x="83" y="152" fontSize="9" fill="#4C5A51">마케팅 실적 취합</text>
          <text x="240" y="134" fill="#F3EBDD">n8n FLOW</text>
          <text x="240" y="152" fontSize="9" fill="#A6C4B0">시각적 오케스트레이션</text>
          <text x="402" y="134">FASTAPI</text>
          <text x="402" y="152" fontSize="9" fill="#4C5A51">정제·가공 로직</text>
          <text x="558" y="130" fill="#A6C4B0">DOCKER</text>
          <text x="558" y="152" fill="#F3EBDD" fontSize="12">4H → 5M</text>
        </g>
      </svg>
    );
  }

  if (id === 'gas-utm') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="Google Apps Script UTM 자동 생성 구조">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="30" y="54" width="170" height="172" fill="#FAF6EE" />
          <rect x="236" y="92" width="168" height="96" fill="#2F4A3A" />
          <rect x="440" y="54" width="170" height="172" fill="#1B2820" />
          <line x1="200" y1="140" x2="236" y2="140" />
          <line x1="404" y1="140" x2="440" y2="140" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="115" y="114">GOOGLE SHEET</text>
          <text x="115" y="136" fontSize="9" fill="#4C5A51">utm_source / medium</text>
          <text x="115" y="154" fontSize="9" fill="#4C5A51">campaign / content</text>
          <text x="320" y="134" fill="#F3EBDD">APPS SCRIPT</text>
          <text x="320" y="154" fontSize="9" fill="#A6C4B0">규칙 검증 · 자동 완성</text>
          <text x="525" y="122" fill="#A6C4B0">STANDARD UTM</text>
          <text x="525" y="148" fill="#F3EBDD" fontSize="13">100M → 50M</text>
          <text x="525" y="170" fill="#F3EBDD" fontSize="9">50% TIME SAVED</text>
        </g>
      </svg>
    );
  }

  if (id === 'geo-schema') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="AI 검색 GEO 웹 데이터 구조화 흐름">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="28" y="88" width="142" height="104" fill="#FAF6EE" />
          <rect x="208" y="88" width="186" height="104" fill="#2F4A3A" />
          <rect x="432" y="88" width="180" height="104" fill="#1B2820" />
          <line x1="170" y1="140" x2="208" y2="140" />
          <line x1="394" y1="140" x2="432" y2="140" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="99" y="130">PRODUCT / FAQ</text>
          <text x="99" y="150" fontSize="9" fill="#4C5A51">교육 상품 메타데이터</text>
          <text x="301" y="130" fill="#F3EBDD">GTM JSON-LD</text>
          <text x="301" y="150" fontSize="9" fill="#A6C4B0">개발 검수 기준 구조화 배포</text>
          <text x="522" y="124" fill="#A6C4B0">AI SEARCH GEO</text>
          <text x="522" y="150" fill="#F3EBDD" fontSize="13">+120% TRAFFIC</text>
          <text x="522" y="170" fill="#F3EBDD" fontSize="9">FIRST AI REVENUE</text>
        </g>
      </svg>
    );
  }

  if (id === 'bigquery-cpa') {
    return (
      <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="BigQuery 유입 경로 교차 분석 및 타깃 중복 제거">
        <rect width="640" height="280" fill="#E6DCCB" />
        <g stroke="#1B2820" strokeWidth="2">
          <rect x="28" y="42" width="150" height="74" fill="#FAF6EE" />
          <rect x="28" y="164" width="150" height="74" fill="#FAF6EE" />
          <rect x="234" y="88" width="170" height="104" fill="#2F4A3A" />
          <rect x="456" y="88" width="156" height="104" fill="#1B2820" />
          <polyline points="178,79 206,79 206,125 234,125" fill="none" />
          <polyline points="178,201 206,201 206,155 234,155" fill="none" />
          <line x1="404" y1="140" x2="456" y2="140" />
        </g>
        <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
          <text x="103" y="74">SEARCH ADS</text>
          <text x="103" y="94" fontSize="9" fill="#4C5A51">구글 검색광고</text>
          <text x="103" y="196">PMAX ADS</text>
          <text x="103" y="216" fontSize="9" fill="#4C5A51">퍼포먼스 맥스</text>
          <text x="319" y="130" fill="#F3EBDD">BIGQUERY</text>
          <text x="319" y="150" fontSize="9" fill="#A6C4B0">쿠키·접속시간 교차분석</text>
          <text x="534" y="126" fill="#A6C4B0">DEDUP TARGET</text>
          <text x="534" y="152" fill="#F3EBDD" fontSize="13">CPA -15%</text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 280" width="100%" height={height} role="img" aria-label="GTM 및 Meta 픽셀 전환 추적 최적화 루프">
      <rect width="640" height="280" fill="#E6DCCB" />
      <g stroke="#1B2820" strokeWidth="2">
        <rect x="28" y="90" width="144" height="100" fill="#FAF6EE" />
        <rect x="220" y="90" width="166" height="100" fill="#2F4A3A" />
        <rect x="434" y="90" width="178" height="100" fill="#1B2820" />
        <line x1="172" y1="140" x2="220" y2="140" />
        <line x1="386" y1="140" x2="434" y2="140" />
      </g>
      <g fontFamily="Geist Mono, monospace" fontSize="11" fontWeight="700" fill="#1B2820" textAnchor="middle">
        <text x="100" y="132">EVENT PAGE</text>
        <text x="100" y="152" fontSize="9" fill="#4C5A51">행동·신청 시점</text>
        <text x="303" y="132" fill="#F3EBDD">GTM + PIXEL</text>
        <text x="303" y="152" fontSize="9" fill="#A6C4B0">맞춤 전환 데이터 학습</text>
        <text x="523" y="126" fill="#A6C4B0">CONVERSION</text>
        <text x="523" y="152" fill="#F3EBDD" fontSize="13">+1,200%</text>
      </g>
    </svg>
  );
}
