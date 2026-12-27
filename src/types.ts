export type PageId =
  | 'home'
  | 'safety-map'
  | 'anonymous-report'
  | 'scenario-sim'
  | 'safety-guide'
  | 'data-center'
  | 'profile';

export type ReportCategoryId = 'lighting' | 'loitering' | 'equipment' | 'blindspot';

export type ReportTimeframe = '剛剛發生' | '1小時內' | '夜間常見狀況';

export interface AnonymousReport {
  id: string;
  location: string;
  category: ReportCategoryId;
  timeframe: ReportTimeframe;
  notes: string;
  photoName?: string;
  createdAt: string;
}

export interface EmergencyContact {
  id: string;
  name: string;
  subtitle: string;
  phone: string;
  displayPhone?: string;
  icon: string;
  tone: 'error' | 'sunny' | 'primary' | 'secondary';
  badgeLabel: string;
  isDefault?: boolean;
}

export interface DangerLocation {
  id: string;
  name: string;
  district: string;
  reason: string;
  mapQuery: string;
}

export interface ScenarioOption {
  id: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  label: string;
  adviceTitle: string;
  adviceBody: string;
  isRecommended: boolean;
}

export interface ScenarioItem {
  id: string;
  topicLabel: string;
  kicker: string;
  time: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  accentIcon: string;
  options: ScenarioOption[];
}

export interface BystanderPrinciple {
  id: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  summary: string;
  detailTitle: string;
  detailScript: string;
  steps: string[];
}

export interface SafetyArticle {
  id: string;
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  meta: string;
  points: string[];
}

export interface UserSettings {
  nightAutoShare: boolean;
  hotspotAlert: boolean;
  nearbyReportPush: boolean;
  locationConsent: 'granted' | 'denied' | null;
}

export interface SafeHerStats {
  totalReports: number;
  baseReports: number;
  userReportCount: number;
  improvedCases: number;
  breakdown: {
    id: ReportCategoryId;
    label: string;
    count: number;
    percentage: number;
    barClass: string;
    textClass: string;
  }[];
}
