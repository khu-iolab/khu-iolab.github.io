// ===== Single source of truth for lab news =====
// Add new items to the TOP of the array (newest first).
const NEWS_ITEMS = [
    {
        date: '2026.12.03',
        badge: null,
        title: { ko: '제22회 한국대학생 산업공학 프로젝트 경진대회 금상 수상', en: 'Gold Prize at the 22nd Korean Undergraduate IE Project Competition' },
        desc: {
            ko: '최승현 학생이 대한산업공학회 주최 「제22회 한국대학생 산업공학 프로젝트 경진대회」에서 <strong>「압력 기반 하역을 반영한 수소 재고-배송 최적화」</strong>로 금상을 수상하였습니다. 12월 3일 부산 BPEX에서 열린 대한산업공학회 추계학술대회에서 최승현 학생은 충전소 방문 순서와 트레일러 잔압이 수소 압축 비용에 미치는 영향을 설명했습니다. 현장 사진에는 프로젝트 발표와 시상식, 연구실 구성원들이 함께한 식사 자리를 담았습니다.',
            en: 'Seunghyeon Choi won the Gold Prize at the 22nd Korean Undergraduate Industrial Engineering Project Competition hosted by the Korean Institute of Industrial Engineers (KIIE) with the project <strong>"Hydrogen Inventory-Routing Optimization with Pressure-Based Unloading"</strong>. At the KIIE Fall Conference on December 3 at BPEX in Busan, Choi explained how station visit order and the pressure remaining in a tube trailer affect hydrogen compression costs. The photos follow the presentation, award ceremony and a meal with the lab.'
        }
    },
    {
        "date": "2026.12.01",
        "badge": null,
        "title": {
            "ko": "APIEMS 2026에서 도심 드론 배송 연구 발표",
            "en": "IO-LAB Presents Urban Drone Delivery Research at APIEMS 2026"
        },
        "desc": {
            "ko": "김석중 연구원과 정호영 교수가 부산항국제전시컨벤션센터(BPEX)에서 열린 제26회 아시아·태평양 산업공학 및 경영시스템 국제학술대회(APIEMS 2026)에 참가했습니다. 김석중 연구원은 바람을 고려해 도심 배송 드론의 비행 고도를 경로 구간별로 선택하는 공동 연구를 발표했습니다. 세션을 마친 뒤 발표자들과 기념사진을 찍었습니다. 호텔에서 바라본 부산 풍경은 영상에 담았고, 저녁에는 밀양갈비에서 함께 식사했습니다.",
            "en": "Seokjung Kim and Prof. Ho Young Jeong attended the 26th Asia-Pacific Industrial Engineering and Management Systems Conference (APIEMS 2026) at BPEX in Busan. Kim presented their joint study on selecting flight altitudes for individual segments of urban drone delivery routes under wind conditions. After the session, the presenters gathered for a group photo. The gallery also includes a short video of Busan from our hotel and a photo from dinner at Miryang Galbi."
        }
    },
    {
        date: '2026.10.23',
        badge: null,
        title: { ko: '한국디지털산업학회 이사 부임', en: 'Appointed Director of KDIS' },
        desc: {
            ko: '정호영 교수가 한국디지털산업학회 이사로 부임하였습니다.',
            en: 'Prof. Ho Young Jeong has been appointed as a Director of the Korean Digital Industry Society (KDIS).'
        }
    },
    {
        date: '2026.04.16',
        badge: { ko: '예정', en: 'Upcoming' },
        title: { ko: '한국물류과학기술학회 특별세션 연사 초청', en: 'Invited Speaker at KLST Special Session' },
        desc: {
            ko: '정호영 교수가 한국물류과학기술학회 특별세션에 연사로 초청되었습니다. 발표 주제: <strong>「외판원 문제에서 양자 어닐링 기반 샘플 해 집합의 머신러닝 기반 실행가능성 개선 기법」</strong>',
            en: 'Prof. Ho Young Jeong was invited as a speaker at a special session of the Korean Society of Logistics Science and Technology (KLST). Topic: <strong>"ML-Based Feasibility Improvement of Quantum Annealing-Based Sample Solution Sets for the Traveling Salesman Problem"</strong>'
        }
    },
    {
        date: '2026.02.10',
        badge: null,
        title: { ko: '연구실 홈페이지 오픈', en: 'Lab Website Launch' },
        desc: {
            ko: 'Intelligent Optimization LAB (IO-LAB)의 공식 홈페이지를 오픈했습니다. 연구실의 최신 연구 성과와 소식을 확인하실 수 있습니다.',
            en: 'The official website of Intelligent Optimization LAB (IO-LAB) is now live. Stay updated with the latest research and news from the lab.'
        }
    }
];
