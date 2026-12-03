// ===== Single source of truth for lab news =====
// Add new items to the TOP of the array (newest first).
const NEWS_ITEMS = [
    {
        date: '2026.12.03',
        badge: null,
        title: { ko: '제22회 한국대학생 산업공학 프로젝트 경진대회 금상 수상', en: 'Gold Prize at the 22nd Korean Undergraduate IE Project Competition' },
        desc: {
            ko: '최승현 학생이 대한산업공학회 주최 「제22회 한국대학생 산업공학 프로젝트 경진대회」에서 <strong>「압력 기반 하역을 반영한 수소 재고-배송 최적화」</strong>로 금상을 수상하였습니다.',
            en: 'Seunghyeon Choi won the Gold Prize at the 22nd Korean Undergraduate Industrial Engineering Project Competition hosted by the Korean Institute of Industrial Engineers (KIIE) with the project <strong>"Hydrogen Inventory-Routing Optimization with Pressure-Based Unloading"</strong>.'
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
