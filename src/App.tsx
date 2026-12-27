import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { EmergencyModal } from './components/EmergencyModal';
import { LocationConsentModal } from './components/LocationConsentModal';
import { NotificationModal } from './components/NotificationModal';
import {
  calculateSafetyStats,
  loadCompletedScenarios,
  loadStoredReports,
  loadStoredSettings,
  saveCompletedScenarios,
  saveStoredReports,
  saveStoredSettings,
} from './data/safeherData';
import { AnonymousReportPage } from './pages/AnonymousReportPage';
import { DataCenterPage } from './pages/DataCenterPage';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { SafetyGuidePage } from './pages/SafetyGuidePage';
import { SafetyMapPage } from './pages/SafetyMapPage';
import { ScenarioSimPage } from './pages/ScenarioSimPage';
import type { AnonymousReport, PageId, UserSettings } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [mapQueryIntent, setMapQueryIntent] = useState<string>('');
  const [reports, setReports] = useState<AnonymousReport[]>(() => loadStoredReports());
  const [settings, setSettings] = useState<UserSettings>(() => loadStoredSettings());
  const [completedScenarios, setCompletedScenarios] = useState<string[]>(() =>
    loadCompletedScenarios(),
  );

  const [emergencyOpen, setEmergencyOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [consentOpen, setConsentOpen] = useState(false);

  const pendingGeoCallbackRef = useRef<{
    onSuccess?: (lat: number, lng: number) => void;
    onStatus?: (text: string) => void;
  } | null>(null);

  const stats = useMemo(() => calculateSafetyStats(reports), [reports]);

  useEffect(() => {
    saveStoredReports(reports);
  }, [reports]);

  useEffect(() => {
    saveStoredSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveCompletedScenarios(completedScenarios);
  }, [completedScenarios]);

  const handleNavigate = useCallback((page: PageId, mapQuery?: string) => {
    if (mapQuery !== undefined) {
      setMapQueryIntent(mapQuery);
    } else if (page !== 'safety-map') {
      setMapQueryIntent('');
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleUpdateSettings = useCallback((patch: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const handleSubmitReport = useCallback(
    (payload: Omit<AnonymousReport, 'id' | 'createdAt'>) => {
      const next: AnonymousReport = {
        ...payload,
        id: `rep-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setReports((prev) => [next, ...prev]);
    },
    [],
  );

  const handleCompleteScenario = useCallback((scenarioId: string) => {
    setCompletedScenarios((prev) =>
      prev.includes(scenarioId) ? prev : [...prev, scenarioId],
    );
  }, []);

  const executeGeolocation = useCallback(
    (onSuccess?: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => {
      if (!navigator.geolocation) {
        onStatus?.('裝置不支援即時定位，請改用搜尋列');
        return;
      }
      onStatus?.('正在取得即時定位…');
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          onSuccess?.(pos.coords.latitude, pos.coords.longitude);
        },
        () => {
          onStatus?.('無法取得定位，請確認權限或手動輸入');
        },
      );
    },
    [],
  );

  const handleRequestGeolocation = useCallback(
    (onSuccess: (lat: number, lng: number) => void, onStatus?: (text: string) => void) => {
      if (settings.locationConsent === 'granted') {
        executeGeolocation(onSuccess, onStatus);
      } else {
        pendingGeoCallbackRef.current = { onSuccess, onStatus };
        setConsentOpen(true);
      }
    },
    [settings.locationConsent, executeGeolocation],
  );

  const handleConfirmLocationConsent = useCallback(() => {
    setConsentOpen(false);
    handleUpdateSettings({ locationConsent: 'granted' });
    const pending = pendingGeoCallbackRef.current;
    pendingGeoCallbackRef.current = null;
    if (pending) {
      executeGeolocation(pending.onSuccess, pending.onStatus);
    }
  }, [executeGeolocation, handleUpdateSettings]);

  const handleDeclineLocationConsent = useCallback(() => {
    setConsentOpen(false);
    handleUpdateSettings({ locationConsent: 'denied' });
    const pending = pendingGeoCallbackRef.current;
    pendingGeoCallbackRef.current = null;
    pending?.onStatus?.('未開啟即時定位，仍可使用搜尋功能');
  }, [handleUpdateSettings]);

  return (
    <div className="min-h-screen w-full max-w-md mx-auto bg-surface flex flex-col relative pb-28 shadow-sm">
      {currentPage === 'home' && (
        <HomePage
          stats={stats}
          onNavigate={handleNavigate}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onRequestGeolocation={handleRequestGeolocation}
        />
      )}

      {currentPage === 'safety-map' && (
        <SafetyMapPage
          initialQuery={mapQueryIntent}
          onNavigate={handleNavigate}
          onRequestGeolocation={handleRequestGeolocation}
        />
      )}

      {currentPage === 'anonymous-report' && (
        <AnonymousReportPage
          onNavigate={handleNavigate}
          onSubmitReport={handleSubmitReport}
          onRequestGeolocation={handleRequestGeolocation}
        />
      )}

      {currentPage === 'scenario-sim' && (
        <ScenarioSimPage
          completedIds={completedScenarios}
          onCompleteScenario={handleCompleteScenario}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === 'safety-guide' && (
        <SafetyGuidePage onNavigate={handleNavigate} />
      )}

      {currentPage === 'data-center' && (
        <DataCenterPage
          stats={stats}
          onNavigate={handleNavigate}
          onRequestGeolocation={handleRequestGeolocation}
        />
      )}

      {currentPage === 'profile' && (
        <ProfilePage
          reports={reports}
          completedScenarioCount={completedScenarios.length}
          settings={settings}
          onUpdateSettings={handleUpdateSettings}
          onRequestLocationConsent={() => {
            pendingGeoCallbackRef.current = null;
            setConsentOpen(true);
          }}
          onOpenEmergency={() => setEmergencyOpen(true)}
          onOpenNotifications={() => setNotificationsOpen(true)}
          onNavigate={handleNavigate}
        />
      )}

      <BottomNav
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenEmergency={() => setEmergencyOpen(true)}
      />

      <EmergencyModal open={emergencyOpen} onClose={() => setEmergencyOpen(false)} />

      <NotificationModal
        open={notificationsOpen}
        onClose={() => setNotificationsOpen(false)}
        onNavigate={handleNavigate}
      />

      <LocationConsentModal
        open={consentOpen}
        description="SafeHer 僅在您主動授權後取得目前位置，用於顯示周邊安全動態、路線起點與回報地點，不會在背景追蹤或儲存您的行蹤。"
        confirmLabel="同意並定位"
        onConfirm={handleConfirmLocationConsent}
        onDecline={handleDeclineLocationConsent}
      />
    </div>
  );
}
