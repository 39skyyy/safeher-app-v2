import guideBystanderImg from '../assets/images/guide_bystander_purple_1798388692499.jpg';
import heroWalkPurpleImg from '../assets/images/hero_walk_purple_1798388693048.jpg';
import scenarioElevatorDoorImg from '../assets/images/scenario_elevator_door_1798388017717.jpg';
import scenarioMetroCarImg from '../assets/images/scenario_metro_car_1798388017179.jpg';
import scenarioNightWalkImg from '../assets/images/scenario_night_walk_1798388016137.jpg';
import scenarioPublicCafeImg from '../assets/images/scenario_public_cafe_1798388015421.jpg';
import type {
  AnonymousReport,
  BystanderPrinciple,
  DangerLocation,
  EmergencyContact,
  ReportCategoryId,
  SafeHerStats,
  SafetyArticle,
  ScenarioItem,
  UserSettings,
} from '../types';

export const DESIGN_IMAGES = {
  heroWalkPastel: heroWalkPurpleImg,
  safetyMapBase:
    'https://lh3.googleusercontent.com/aida/ALJJyrCRcgwCemsy7VtM9XiSuaKxTpsbNFOcIJe_Q611d_Bdbo2FiGoDKEnAKP0f7Su1s173yz1zi5-XnMg78blnp-3h38UUB4Mvved92PFOvSQORm3Zy4OeZAfmli1hdZu6qXCaZLesX_4TIKGoXMDuOMpbPM-4-XYW1YHkDXXqHcx5ZmvOf1bsRtTOFuOebFk22mnC5Lw5Gt0O0Xy0Qf06PJHpc4dRDzYTM2eGWuNvUH-jYp2FyJSLrWWb',
  scenarioNightWalk: scenarioNightWalkImg,
  guideBystander: guideBystanderImg,
};

export const STORAGE_KEYS = {
  reports: 'safeher_reports',
  settings: 'safeher_settings',
  completedScenarios: 'safeher_completed_scenarios',
  locationConsent: 'safeher_location_consent',
  contacts: 'safeher_contacts',
} as const;

export const DEFAULT_MAP_QUERY = '台北市';
export const DEFAULT_NAV_ORIGIN = '台北市';
export const DEFAULT_NAV_DESTINATION = '捷運忠孝復興站';
export const SAFEHER_GOOGLE_MAPS_LIST_URL =
  'https://www.google.com/maps/@/data=!3m1!4b1!4m3!11m2!2swBWGUXTTo9PJ2h_N-O4CNQ!3e3!18m1!1e1?entry=tts&g_ep=EgoyMDI2MTIxNi4wKgBIAVAD&skid=9ec48ba8-ba7c-4557-b503-af3d47a50772';
export const SAFEHER_MY_MAPS_EMBED_URL =
  'https://www.google.com/maps/d/embed?mid=1tpX7ZwRdqIF3Wfjpp69-lueLJ2j_NP4&ehbc=2E312F';
export const SAFEHER_MY_MAPS_VIEWER_URL =
  'https://www.google.com/maps/d/viewer?mid=1tpX7ZwRdqIF3Wfjpp69-lueLJ2j_NP4';

export function buildGoogleMapsEmbedUrl(query: string, zoom = 12): string {
  const safeQuery = query.trim() || DEFAULT_MAP_QUERY;
  const safeZoom = Math.min(18, Math.max(7, Math.round(zoom)));
  return `https://maps.google.com/maps?q=${encodeURIComponent(safeQuery)}&z=${safeZoom}&output=embed`;
}

export function buildGoogleMapsSearchUrl(query: string): string {
  const safeQuery = query.trim() || DEFAULT_MAP_QUERY;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(safeQuery)}`;
}

export function buildGoogleMapsDirectionsUrl(origin: string, destination: string): string {
  const orig = origin.trim() || DEFAULT_NAV_ORIGIN;
  const dest = destination.trim() || DEFAULT_NAV_DESTINATION;
  return `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(orig)}&destination=${encodeURIComponent(dest)}&travelmode=walking`;
}

export const REPORT_CATEGORIES: {
  id: ReportCategoryId;
  title: string;
  subtitle: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
}[] = [
  {
    id: 'lighting',
    title: '照明不足',
    subtitle: '路燈熄滅或視線昏暗',
    icon: 'lightbulb',
    iconBgClass: 'bg-surface-bright',
    iconTextClass: 'text-primary',
  },
  {
    id: 'loitering',
    title: '可疑逗留',
    subtitle: '跟蹤或異常徘徊行為',
    icon: 'visibility',
    iconBgClass: 'bg-blush-soft',
    iconTextClass: 'text-error',
  },
  {
    id: 'equipment',
    title: '設備異常',
    subtitle: '監視器或求救鈴損壞',
    icon: 'videocam_off',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
  },
  {
    id: 'blindspot',
    title: '環境死角',
    subtitle: '施工遮蔽或人煙稀少',
    icon: 'warning',
    iconBgClass: 'bg-sunny-soft',
    iconTextClass: 'text-on-tertiary-container',
  },
];

// Base counts sum to 1,284 to match SafeHer Data Center design faithfully
const BASE_CATEGORY_COUNTS: Record<ReportCategoryId, number> = {
  lighting: 617, // ~48%
  equipment: 334, // ~26%
  blindspot: 231, // ~18%
  loitering: 102, // ~8%
};

export const BASE_TOTAL_REPORTS = 1284;
export const BASE_IMPROVED_CASES = 342;

export function calculateSafetyStats(reports: AnonymousReport[]): SafeHerStats {
  const counts: Record<ReportCategoryId, number> = {
    lighting: BASE_CATEGORY_COUNTS.lighting,
    equipment: BASE_CATEGORY_COUNTS.equipment,
    blindspot: BASE_CATEGORY_COUNTS.blindspot,
    loitering: BASE_CATEGORY_COUNTS.loitering,
  };

  for (const r of reports) {
    if (r.category in counts) {
      counts[r.category] += 1;
    }
  }

  const totalReports =
    counts.lighting + counts.equipment + counts.blindspot + counts.loitering;

  const items: {
    id: ReportCategoryId;
    label: string;
    count: number;
    barClass: string;
    textClass: string;
  }[] = [
    {
      id: 'lighting',
      label: '照明不足',
      count: counts.lighting,
      barClass: 'bg-primary',
      textClass: 'text-primary',
    },
    {
      id: 'equipment',
      label: '監視器／設備異常',
      count: counts.equipment,
      barClass: 'bg-secondary',
      textClass: 'text-secondary',
    },
    {
      id: 'blindspot',
      label: '環境死角與施工遮蔽',
      count: counts.blindspot,
      barClass: 'bg-tertiary',
      textClass: 'text-tertiary',
    },
    {
      id: 'loitering',
      label: '可疑逗留行為',
      count: counts.loitering,
      barClass: 'bg-error',
      textClass: 'text-error',
    },
  ];

  // Sort by report count descending (matching design subtitle: 依回報次數排序)
  items.sort((a, b) => b.count - a.count);

  const breakdown = items.map((item) => ({
    ...item,
    percentage: Math.round((item.count / totalReports) * 100),
  }));

  return {
    totalReports,
    baseReports: BASE_TOTAL_REPORTS,
    userReportCount: reports.length,
    improvedCases: BASE_IMPROVED_CASES,
    breakdown,
  };
}

export const INITIAL_EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: '110',
    name: '110 報案專線',
    subtitle: '警察局即時救援',
    phone: '110',
    icon: 'local_police',
    tone: 'error',
    badgeLabel: '立即撥打',
    isDefault: true,
  },
  {
    id: '113',
    name: '113 保護專線',
    subtitle: '24小時婦幼保護諮詢',
    phone: '113',
    icon: 'support_agent',
    tone: 'sunny',
    badgeLabel: '免費專線',
    isDefault: true,
  },
  {
    id: 'mom',
    name: '媽媽（信任聯絡人）',
    subtitle: '0912-345-678',
    phone: '0912345678',
    displayPhone: '0912-345-678',
    icon: 'family_restroom',
    tone: 'primary',
    badgeLabel: '快速撥號',
    isDefault: true,
  },
  {
    id: 'xiaoqing',
    name: '小晴（信任聯絡人）',
    subtitle: '0923-456-789',
    phone: '0923456789',
    displayPhone: '0923-456-789',
    icon: 'group',
    tone: 'secondary',
    badgeLabel: '快速撥號',
    isDefault: true,
  },
];

export const DANGER_LOCATIONS: DangerLocation[] = [
  {
    id: 'danger-taipei-station',
    name: '台北車站周邊地下道',
    district: '中正區',
    reason: '深夜人流稀少、出入口動線複雜且部分轉角視線受阻，建議改走地面主要出口並留意周邊動態。',
    mapQuery: '台北車站周邊地下道',
  },
  {
    id: 'danger-xichang',
    name: '萬華區西昌街夜間路段',
    district: '萬華區',
    reason: '夜間巷道照明偏暗、部分路段視線死角較多，建議優先通行主幹道或結伴同行。',
    mapQuery: '台北市萬華區西昌街',
  },
  {
    id: 'danger-linsen',
    name: '中山區林森北路巷弄',
    district: '中山區',
    reason: '夜間可疑逗留情形較多，巷弄狹窄且轉角視線受限，建議避免獨自深入暗巷。',
    mapQuery: '台北市中山區林森北路巷弄',
  },
  {
    id: 'danger-shida',
    name: '大安區師大夜市後巷',
    district: '大安區',
    reason: '商圈散場後巷弄人流驟減、路燈間隔較寬，建議繞行師大路或和平東路等明亮主幹道。',
    mapQuery: '台北市大安區師大夜市後巷',
  },
  {
    id: 'danger-songshou',
    name: '信義區松壽路夜間路段',
    district: '信義區',
    reason: '深夜散場時段人車混雜且部分側巷較為昏暗，通行時建議留意後方動靜並靠近明亮店家。',
    mapQuery: '台北市信義區松壽路',
  },
];

export const SCENARIOS: ScenarioItem[] = [
  {
    id: 'night-walk',
    topicLabel: '夜間返家',
    kicker: '情境一・夜間步行',
    time: '22:30',
    title: '察覺後方有人保持距離尾隨超過兩個街口，此時該如何應對？',
    description:
      '前方 50 公尺處有一間營業中的 24 小時便利商店，右側則是一條通往住宅區的安靜小巷。',
    image: scenarioNightWalkImg,
    imageAlt: '紫色系扁平插畫：女性走在有路燈照明的夜間街道',
    accentIcon: 'nights_stay',
    options: [
      {
        id: 'nw-1',
        icon: 'storefront',
        iconBgClass: 'bg-mint-soft',
        iconTextClass: 'text-primary',
        label: '走進前方 24H 便利商店暫留觀察，並聯繫親友',
        adviceTitle: '推薦做法：移動至明亮開放空間',
        adviceBody:
          '優先走進有店員與監視器的 24H 便利商店暫留觀察，並開啟 SafeHer 分享即時位置給親友，避免獨自進入暗巷。',
        isRecommended: true,
      },
      {
        id: 'nw-2',
        icon: 'directions_run',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '加快腳步跑進右側小巷，試圖抄捷徑擺脫對方',
        adviceTitle: '留意風險：避免進入視線死角',
        adviceBody:
          '跑進安靜暗巷可能因照明不足與缺乏旁人協助而增加風險，建議改往主幹道或明亮店家移動。',
        isRecommended: false,
      },
      {
        id: 'nw-3',
        icon: 'record_voice_over',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '停在原地轉身大聲質問對方為何跟著自己',
        adviceTitle: '留意風險：避免正面衝突',
        adviceBody:
          '在人煙稀少的路段直接停下回頭質問，可能激怒對方或拉近距離；保持安全距離並尋求公共場所協助更為穩妥。',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'ride-harass',
    topicLabel: '搭車遇騷擾',
    kicker: '情境二・大眾運輸與乘車',
    time: '21:15',
    title: '搭乘捷運或計程車時，鄰座乘客持續刻意靠近且言語讓人不適，該怎麼辦？',
    description:
      '車廂即將抵達下一站，車門旁設有緊急對講機，月台上有站務人員值勤。',
    image: scenarioMetroCarImg,
    imageAlt: '紫色系扁平插畫：夜間捷運車廂內部',
    accentIcon: 'subway',
    options: [
      {
        id: 'rh-1',
        icon: 'campaign',
        iconBgClass: 'bg-mint-soft',
        iconTextClass: 'text-primary',
        label: '移動至人多車廂或按下緊急對講機通知站務人員',
        adviceTitle: '推薦做法：迅速拉開距離並尋求現場協助',
        adviceBody:
          '第一時間移動至人潮較多處或靠近司機／對講機，明確告知站務人員發生的狀況，必要時可先在有站務的站點下車。',
        isRecommended: true,
      },
      {
        id: 'rh-2',
        icon: 'phone_in_talk',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '保持沉默戴上耳機，忍耐到終點站再下車',
        adviceTitle: '留意風險：避免孤立與延誤求助時機',
        adviceBody:
          '配戴耳機可能錯過周遭動靜，長時間忍耐也可能讓對方誤判可繼續越界。建議主動移動並告知身邊或車內人員。',
        isRecommended: false,
      },
      {
        id: 'rh-3',
        icon: 'videocam',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '站在原地與對方近距離對罵並單獨拍照理論',
        adviceTitle: '留意風險：先確保距離與人身安全',
        adviceBody:
          '蒐證固然重要，但應在安全距離與有旁人協助下進行；若直接發生口角衝突，反而容易升高風險。',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'elevator-alone',
    topicLabel: '電梯獨處',
    kicker: '情境三・社區與大樓空間',
    time: '23:05',
    title: '深夜準備搭電梯回家，一名神情異常的陌生人突然跟著走進電梯，如何應對？',
    description:
      '電梯門正要關上，你站在靠近按鍵面板的位置，一樓大廳有管理室櫃台。',
    image: scenarioElevatorDoorImg,
    imageAlt: '紫色系扁平插畫：大樓電梯門口',
    accentIcon: 'elevator',
    options: [
      {
        id: 'ea-1',
        icon: 'door_open',
        iconBgClass: 'bg-mint-soft',
        iconTextClass: 'text-primary',
        label: '先微笑說「我忘記拿包裹了」立刻走出電梯回管理室',
        adviceTitle: '推薦做法：信任直覺，主動離開密閉空間',
        adviceBody:
          '感到不安時不需要覺得不好意思，可自然找理由立即退出電梯，前往大廳管理室或明亮公共區域等候下一班。',
        isRecommended: true,
      },
      {
        id: 'ea-2',
        icon: 'pin',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '站在對方背對的位置，直接按自家真實樓層',
        adviceTitle: '留意風險：避免暴露確切住處',
        adviceBody:
          '若無法即時離開電梯，應背靠按鍵面板、側身面向門與對方，必要時按下多個樓層或最近樓層先下梯，避免對方得知住址。',
        isRecommended: false,
      },
      {
        id: 'ea-3',
        icon: 'smartphone',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '低頭滑手機直到抵達自家樓層',
        adviceTitle: '留意風險：保持環境警覺',
        adviceBody:
          '低頭專注手機會降低對周遭動態的掌握。若已同處電梯，保持警覺、留意緊急鈴位置，並準備隨時在最近樓層離開。',
        isRecommended: false,
      },
    ],
  },
  {
    id: 'public-help',
    topicLabel: '更多…',
    kicker: '情境四・公共場所互助',
    time: '20:40',
    title: '在夜市或咖啡廳看到陌生女子神情緊張、不斷想拉開與男子的距離，你能怎麼幫？',
    description:
      '現場人來人往，店家店員就在不遠處的櫃台，當事人正不停回頭張望尋找出口。',
    image: scenarioPublicCafeImg,
    imageAlt: '紫色系扁平插畫：夜市與咖啡廳公共空間',
    accentIcon: 'diversity_3',
    options: [
      {
        id: 'ph-1',
        icon: 'forum',
        iconBgClass: 'bg-mint-soft',
        iconTextClass: 'text-primary',
        label: '自然上前假裝熟人搭話或問路，並留意店員位置',
        adviceTitle: '推薦做法：以溫和方式分散注意力',
        adviceBody:
          '先確保自身安全，再用日常對話自然切入（如「好久不見！」），協助當事人拉開距離，並視情況通知店員或撥打 110。',
        isRecommended: true,
      },
      {
        id: 'ph-2',
        icon: 'visibility_off',
        iconBgClass: 'bg-lavender-soft',
        iconTextClass: 'text-secondary',
        label: '覺得應該只是認識的人在聊天，直接走開',
        adviceTitle: '留意風險：微小關心可能帶來關鍵幫助',
        adviceBody:
          '有時當事人因緊張難以主動開口求救。多停留幾秒確認狀況，或請店員留意，往往就能避免進一步危險。',
        isRecommended: false,
      },
      {
        id: 'ph-3',
        icon: 'flash_on',
        iconBgClass: 'bg-blush-soft',
        iconTextClass: 'text-error',
        label: '衝上去推開對方並大喊錄影公審',
        adviceTitle: '留意風險：優先保護自身與當事人安全',
        adviceBody:
          '肢體推擠可能激化衝突並危及旁觀者安全。採用溫和打斷、陪伴離開與聯繫專業人員接手是更安全的介入原則。',
        isRecommended: false,
      },
    ],
  },
];

export const BYSTANDER_PRINCIPLES: BystanderPrinciple[] = [
  {
    id: 'distract',
    icon: 'forum',
    iconBgClass: 'bg-mint-soft',
    iconTextClass: 'text-primary',
    title: '分散注意力',
    summary: '假裝問路或認出熟人，自然打斷當下緊繃情境。',
    detailTitle: '直接關心・自然搭話',
    detailScript:
      '「請問這班公車有到捷運站嗎？」或「好久不見，我們一起走吧！」用日常對話自然切入，幫對方拉開與騷擾者的距離。',
    steps: [
      '以自然、不帶衝突的語氣靠近當事人',
      '提出簡單日常問題（問路、借面紙、確認時間）',
      '趁對方分神時，眼神示意當事人是否需要一同離開',
    ],
  },
  {
    id: 'accompany',
    icon: 'volunteer_activism',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
    title: '直接陪伴',
    summary: '主動靠近詢問是否需要同行或協助離開現場。',
    detailTitle: '直接介入・確認需求',
    detailScript:
      '走近當事人並保持平和語氣詢問：「你還好嗎？需要我陪你走到前面嗎？」將注意力放在受助者而非對方身上。',
    steps: [
      '站在當事人與對方之間，拉開緩衝距離',
      '尊重當事人意願，避免替對方強行做決定',
      '陪伴移動至明亮店家、站務室或人潮較多處',
    ],
  },
  {
    id: 'delegate',
    icon: 'support_agent',
    iconBgClass: 'bg-mint-soft',
    iconTextClass: 'text-primary',
    title: '尋求協助',
    summary: '聯繫站務人員、店家或警政單位共同處理。',
    detailTitle: '尋求外援・串聯現場人員',
    detailScript:
      '立即通知車長、站務人員、超商店員或保全協助，必要時撥打 110 或 113，讓專業人力接手處理。',
    steps: [
      '若自己不方便直接上前，優先請身邊夥伴或店員協助',
      '簡短說明位置、人數與需要支援的情況',
      '若發生立即危險或肢體衝突，直接撥打 110 報案',
    ],
  },
  {
    id: 'document',
    icon: 'fact_check',
    iconBgClass: 'bg-blush-soft',
    iconTextClass: 'text-error',
    title: '記錄證據',
    summary: '記下時間地點與特徵，提供當事人後續報案參考。',
    detailTitle: '記錄證據・尊重當事人意願',
    detailScript:
      '在安全距離下紀錄時間、地點與車廂編號，事後詢問當事人是否需要影像佐證，切勿未經同意公開散布畫面。',
    steps: [
      '確認現場已有人陪伴協助且自身位置安全再紀錄',
      '優先記下路牌、監視器角度、車號與時間點',
      '交由當事人決定是否保存、報案或刪除資料',
    ],
  },
];

export const SAFETY_ARTICLES: SafetyArticle[] = [
  {
    id: 'tip-taxi',
    icon: 'local_taxi',
    iconBgClass: 'bg-lavender-soft',
    iconTextClass: 'text-secondary',
    title: '夜間搭車前確認 3 步驟',
    meta: '3 分鐘閱讀・核對車牌與分享行程',
    points: [
      '上車前先核對車牌號碼與 App 或車行資訊，並拍下車牌傳給信任聯絡人。',
      '優先選擇後座右側乘客位，上車後確認門鎖與窗戶可正常開啟。',
      '全程開啟 SafeHer 或地圖行程分享，若發現路線異常偏移立即請司機停靠明亮處或撥打 110。',
    ],
  },
  {
    id: 'tip-store',
    icon: 'storefront',
    iconBgClass: 'bg-mint-soft',
    iconTextClass: 'text-primary',
    title: '善用 24H 便利商店求助',
    meta: '2 分鐘閱讀・安全庇護與等待親友',
    points: [
      '全台 24 小時便利商店皆配有照明與監視器，是夜間臨時避險的優先選擇。',
      '進入店內後可先移動至櫃台附近，直接向店員說明「外面有人讓我不安，可以借我待一下嗎？」',
      '在店內安全處聯繫家人或叫車，確認接送車輛抵達門口後再外出。',
    ],
  },
];

export const DEFAULT_SETTINGS: UserSettings = {
  nightAutoShare: true,
  hotspotAlert: true,
  nearbyReportPush: false,
  locationConsent: null,
};

export function loadStoredReports(): AnonymousReport[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.reports);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveStoredReports(reports: AnonymousReport[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.reports, JSON.stringify(reports));
  } catch {
    // Ignore storage quota errors
  }
}

export function loadStoredSettings(): UserSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.settings);
    const consentRaw = localStorage.getItem(STORAGE_KEYS.locationConsent);
    const consent: 'granted' | 'denied' | null =
      consentRaw === 'granted' || consentRaw === 'denied' ? consentRaw : null;
    if (!raw) return { ...DEFAULT_SETTINGS, locationConsent: consent };
    const parsed = JSON.parse(raw);
    return {
      nightAutoShare:
        typeof parsed.nightAutoShare === 'boolean'
          ? parsed.nightAutoShare
          : DEFAULT_SETTINGS.nightAutoShare,
      hotspotAlert:
        typeof parsed.hotspotAlert === 'boolean'
          ? parsed.hotspotAlert
          : DEFAULT_SETTINGS.hotspotAlert,
      nearbyReportPush:
        typeof parsed.nearbyReportPush === 'boolean'
          ? parsed.nearbyReportPush
          : DEFAULT_SETTINGS.nearbyReportPush,
      locationConsent: consent ?? parsed.locationConsent ?? null,
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: UserSettings): void {
  try {
    localStorage.setItem(STORAGE_KEYS.settings, JSON.stringify(settings));
    if (settings.locationConsent) {
      localStorage.setItem(STORAGE_KEYS.locationConsent, settings.locationConsent);
    }
  } catch {
    // Ignore storage quota errors
  }
}

export function loadCompletedScenarios(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.completedScenarios);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveCompletedScenarios(ids: string[]): void {
  try {
    localStorage.setItem(STORAGE_KEYS.completedScenarios, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}
