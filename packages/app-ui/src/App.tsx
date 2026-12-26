import React, { useState, useEffect, useCallback } from 'react';
import { Loader2 } from 'lucide-react';
import {
  TabType, MasterProfile, AppUser, getApi
} from './types';
import { BETA_ALL_MAX_PLAN } from '@nomadic/config';
import { Onboarding } from './features/onboarding/Onboarding';
import { MobileOnboarding } from './features/onboarding/MobileOnboarding';
import { AppShell, Button, EmptyState, PageHeader, useTheme } from '@nomadic/ui';
import { Sidebar } from './components/Sidebar';
import { GO_WINDOW_MS, isTypingTarget, tabForGoKey } from './components/shell/shortcuts';
import { LearnView } from './features/learn/LearnView';
import { UpgradeDialog } from './features/billing/UpgradeDialog';
import { ENTITLEMENTS_KEY } from './features/billing/useEntitlements';
import { queryClient } from './queryClient';
import { FeedView } from './features/feed/FeedView';
import { OutreachView } from './features/outreach/OutreachView';
import { OutreachComingSoon } from './features/outreach/OutreachComingSoon';
import { ApplicationsView } from './features/applications/ApplicationsView';
import { ProfileView } from './features/profile/ProfileView';
import { AdminView } from './features/admin/AdminView';
import { AuthScreen } from './features/auth/AuthScreen';
import { useSessionRestore } from './features/auth/useSessionRestore';
import { HelpView } from './features/help/HelpView';
import { AnswersView } from './features/answers/AnswersView';
import { HomeView } from './features/home/HomeView';
import { ProductTour } from './features/tour/ProductTour';
import { shouldAutoStartTour } from './features/tour/tourLogic';
import { NewsView } from './features/news/NewsView';
import { UpdateRequiredScreen } from './features/updates/UpdateRequiredScreen';
import { WhatsNewDialog } from './features/updates/WhatsNewDialog';
import { ReviewDialog } from './features/review/ReviewDialog';
import { useUpdatePolicy } from './features/updates/useUpdater';
import { ResourceVaultView } from './components/ResourceVaultView';
import { PracticeView } from './features/practice/PracticeView';
import { ProjectsView } from './features/projects/ProjectsView';
import { OpportunityBoardView } from './components/OpportunityBoardView';
import { CommandPalette } from './components/CommandPalette';
import { NomadicAssistant } from './components/NomadicAssistant';
import { isTabEnabled, isTabReachable, FEATURES } from './features';
import { prefs } from './store/preferences';
import { normalizeTier } from './utils/tier-utils';
import { emptyProfile, useAppStore } from './store/appStore';
import { IS_MOBILE } from './platform';
import { MobileShell, MoreView } from './components/shell/MobileShell';
export default function App() {
  // Current user state (session pointer persisted via the preferences module)
  const { theme, setTheme } = useTheme({ defaultTheme: 'system' });
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => prefs.getSidebarCollapsed());
  const toggleSidebar = () => setSidebarCollapsed((c) => { prefs.setSidebarCollapsed(!c); return !c; });

  // Single source of truth: Zustand store (see store/appStore.ts)
  const currentUser = useAppStore((s) => s.currentUser);
  const updatePolicy = useUpdatePolicy();
  const setCurrentUser = useAppStore((s) => s.setCurrentUser);
  const workspaceMode = useAppStore((s) => s.workspaceMode);
  const setWorkspaceModeState = useAppStore((s) => s.setWorkspaceMode);
  const activeTrack = useAppStore((s) => s.activeTrack);
  const setActiveTrack = useAppStore((s) => s.setActiveTrack);
  const showUpgradeModal = useAppStore((s) => s.showUpgradeModal);
  const setShowUpgradeModal = useAppStore((s) => s.setShowUpgradeModal);
  const upgradeFeature = useAppStore((s) => s.upgradeFeature);
  const setUpgradeFeature = useAppStore((s) => s.setUpgradeFeature);
  const showCommandPalette = useAppStore((s) => s.showCommandPalette);
  const setShowCommandPalette = useAppStore((s) => s.setShowCommandPalette);
  const wantsLogin = useAppStore((s) => s.wantsLogin);
  const setWantsLogin = useAppStore((s) => s.setWantsLogin);
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const tabIntent = useAppStore((s) => s.tabIntent);
  const setTabIntent = useAppStore((s) => s.setTabIntent);
  const outreachTargetCompany = useAppStore((s) => s.outreachTargetCompany);
  const setOutreachTargetCompany = useAppStore((s) => s.setOutreachTargetCompany);
  const profile = useAppStore((s) => s.profile);
  const setProfile = useAppStore((s) => s.setProfile);
  const onboardingLoaded = useAppStore((s) => s.onboardingLoaded);
  const setOnboardingLoaded = useAppStore((s) => s.setOnboardingLoaded);
  const showOnboarding = useAppStore((s) => s.showOnboarding);
  const setShowOnboarding = useAppStore((s) => s.setShowOnboarding);
  const savingProfile = useAppStore((s) => s.savingProfile);
  const setSavingProfile = useAppStore((s) => s.setSavingProfile);
  const heartbeat = useAppStore((s) => s.heartbeat);
  const setHeartbeat = useAppStore((s) => s.setHeartbeat);
  const logs = useAppStore((s) => s.logs);
  const setLogs = useAppStore((s) => s.setLogs);

  const addLog = useCallback((message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const entry = `[${timestamp}] ${message}`;
    setLogs((prev) => [entry, ...prev.slice(0, 199)]);
  }, []);

  const loadProfileFromDb = async (): Promise<MasterProfile | null> => {
    const api = getApi();
    if (!api) {
      setOnboardingLoaded(true);
      return null;
    }

    try {
      const res: any = await api.getMasterProfile();
      const data = (res && res.data) ? res.data : res;
      if (data) {
        let customAnswersObj = {};
        try {
          if (data.customAnswersJson) customAnswersObj = JSON.parse(data.customAnswersJson);
          else if (data.custom_answers_json) customAnswersObj = JSON.parse(data.custom_answers_json);
        } catch {}

        const isCompleted = data.onboarding_completed !== undefined
          ? Boolean(data.onboarding_completed)
          : Boolean(data.onboardingCompleted);

        const mapped: MasterProfile = {
          firstName: data.firstName || data.first_name || '',
          lastName: data.lastName || data.last_name || '',
          email: data.email || '',
          phone: data.phone || '',
          linkedin: data.linkedin || data.linkedin_url || '',
          github: data.github || data.github_url || '',
          sponsorship: data.sponsorship || 'No',
          desiredSalary: data.desiredSalary || data.desired_salary || '',
          noticePeriod: data.noticePeriod || data.notice_period || '2 weeks',
          groqApiKey: data.groqApiKey || data.groq_api_key || '',
          smtpPassword: data.smtpPassword || data.smtp_password || '',
          resumeText: data.resumeText || data.resume_text || '',
          desiredTitle: data.desiredTitle || data.desired_title || '',
          techStack: data.techStack || data.tech_stack || '',
          customAnswers: customAnswersObj,
          onboardingCompleted: isCompleted,
        };
        setProfile(mapped);
        if (!isCompleted) {
          setShowOnboarding(true);
        } else {
          setShowOnboarding(false);
        }
        return mapped;
      } else {
        setShowOnboarding(true);
        return null;
      }
    } catch (err: any) {
      addLog(`[Profile] Local profile init: ${err?.message || String(err)}`);
      return null;
    } finally {
      setOnboardingLoaded(true);
    }
  };

  // A disabled feature's tab (e.g. a restored preference) falls back to the default view; "coming soon" pages stay.
  useEffect(() => {
    if (!isTabReachable(activeTab)) setActiveTab('home');
  }, [activeTab, activeTrack]);

  useEffect(() => {
    loadProfileFromDb();
  }, []);

  // Ctrl/Cmd+K opens search; G then a letter jumps to a page; [ collapses the sidebar (not while typing).
  const goPending = React.useRef(0);
  const navigateRef = React.useRef<(tab: TabType) => void>(() => {});
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowCommandPalette((prev) => !prev);
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented || isTypingTarget(e.target)) return;
      if (document.querySelector('[role="dialog"]')) return;
      if (Date.now() - goPending.current < GO_WINDOW_MS) {
        goPending.current = 0;
        const tab = tabForGoKey(e.key);
        if (tab && isTabReachable(tab)) { e.preventDefault(); navigateRef.current(tab); }
        return;
      }
      if (e.key === 'g' || e.key === 'G') { goPending.current = Date.now(); return; }
      if (e.key === '[') { e.preventDefault(); toggleSidebar(); }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (newTab: TabType, intent?: string) => {
    setTabIntent(intent ?? null);
    setActiveTab(newTab);
    if (['learner-roadmaps', 'learner-resources', 'learner-interview-prep', 'learner-projects'].includes(newTab)) {
      setActiveTrack('learner');
      prefs.setTrack('learner');
      prefs.setLastTab('learner', newTab);
    } else if (['feed', 'outreach', 'applications'].includes(newTab)) {
      setActiveTrack('seeker');
      prefs.setTrack('seeker');
      prefs.setLastTab('seeker', newTab);
    } else {
      // Shared tabs: opportunities, settings, logs
      prefs.setLastTab(activeTrack, newTab);
    }
  };

  navigateRef.current = handleNavigate;

  const handleLoginSuccess = async (user: AppUser) => {
    void queryClient.invalidateQueries({ queryKey: ENTITLEMENTS_KEY });
    // Drop the previous account's profile so a new account cannot reach the app (or the tour) before onboarding.
    setProfile(emptyProfile());
    if (user.onboardingCompleted === false) setShowOnboarding(true);
    setCurrentUser(user);
    prefs.setUser(user);

    const loadedProf = await loadProfileFromDb();

    const isExistingUser = Boolean(
      user.onboardingCompleted ||
      loadedProf?.onboardingCompleted
    );

    if (isExistingUser) {
      setShowOnboarding(false);
      if (user.role === 'admin') {
        setActiveTab('admin-overview');
      } else {
        setActiveTab('home');
      }
      addLog(`[Auth] Session active (${user.email}).`);
    } else {
      setShowOnboarding(true);
      addLog(`[Auth] New user (${user.email}) registered. Direct to onboarding.`);
    }
  };

  const [signedOutNotice, setSignedOutNotice] = useState<string | null>(null);

  // First-run walkthrough (desktop): once per account on this computer, only after onboarding is finished; replayable
  // from Help and search.
  const [tourOpen, setTourOpen] = useState(false);
  const tourEmail = currentUser?.email ?? '';
  const onboardingDone = onboardingLoaded && !showOnboarding && Boolean(currentUser?.onboardingCompleted || profile.onboardingCompleted);
  useEffect(() => {
    if (shouldAutoStartTour({ isMobile: IS_MOBILE, email: tourEmail, onboardingDone, seen: Boolean(tourEmail) && prefs.getTourSeen(tourEmail) })) setTourOpen(true);
  }, [tourEmail, onboardingDone]);
  const startTour = () => { setShowCommandPalette(false); setTourOpen(true); };
  const closeTour = () => {
    setTourOpen(false);
    if (tourEmail) prefs.setTourSeen(tourEmail);
    addLog('[Tour] Walkthrough closed.');
  };

  const handleLogout = () => {
    queryClient.removeQueries({ queryKey: ENTITLEMENTS_KEY });
    setCurrentUser(null);
    setProfile(emptyProfile());
    setShowOnboarding(false);
    setTourOpen(false);
    try {
      prefs.setUser(null);
      sessionStorage.clear();
      const api = getApi();
      if (api && (api as any).authLogout) {
        (api as any).authLogout();
      }
    } catch {}
    setActiveTab('home');
    addLog('[Auth] Signed out successfully.');
  };

  const sessionReady = useSessionRestore(
    currentUser,
    (reason) => {
      if (!useAppStore.getState().currentUser) return;
      addLog(`[Auth] Session ended: ${reason || 'no reason given'}`);
      setSignedOutNotice(`You were signed out${reason ? ` (${reason})` : ''}. Sign in again to continue.`);
      handleLogout();
    },
    setHeartbeat,
  );

  const handleSaveProfile = async (updatedProfile?: MasterProfile): Promise<boolean> => {
    const api = getApi();
    const profToSave = updatedProfile || profile;
    setSavingProfile(true);
    setProfile(profToSave);
    if (profToSave.workspaceMode) {
      setWorkspaceModeState(profToSave.workspaceMode);
      prefs.setWorkspaceMode(profToSave.workspaceMode);
      if (profToSave.workspaceMode === 'learner_only') {
        setActiveTrack('learner');
      } else if (profToSave.workspaceMode === 'seeker_only') {
        setActiveTrack('seeker');
      }
    }
    if (profToSave.targetOpportunityType) {
      prefs.setOppType(profToSave.targetOpportunityType);
    }
    try {
      if (api && api.saveMasterProfile) {
        const res: any = await api.saveMasterProfile({
          firstName: profToSave.firstName,
          lastName: profToSave.lastName,
          email: profToSave.email,
          phone: profToSave.phone,
          linkedin: profToSave.linkedin,
          github: profToSave.github,
          sponsorship: profToSave.sponsorship,
          desiredSalary: profToSave.desiredSalary,
          noticePeriod: profToSave.noticePeriod,
          groqApiKey: profToSave.groqApiKey,
          smtpPassword: profToSave.smtpPassword,
          resumeText: profToSave.resumeText,
          desiredTitle: profToSave.desiredTitle,
          techStack: profToSave.techStack,
          customAnswersJson: JSON.stringify(profToSave.customAnswers || {}),
          onboarding_completed: 1,
        });
        if (res && res.success === false) throw new Error(res.error || 'Save rejected');
      }
      addLog('[Profile] Master candidate profile saved.');
      return true;
    } catch (err: any) {
      addLog(`[Profile] Failed to save profile: ${err?.message || String(err)}`);
      return false;
    } finally {
      setSavingProfile(false);
    }
  };

  const handleOpenUpgrade = (featureName?: string) => {
    if (BETA_ALL_MAX_PLAN) return;
    setUpgradeFeature(featureName || '');
    setShowUpgradeModal(true);
  };
  const openUpgrade = BETA_ALL_MAX_PLAN ? undefined : handleOpenUpgrade;

  // 1. If not logged in, ALWAYS show the Login & Sign-up page first
  if (updatePolicy?.required) return <UpdateRequiredScreen policy={updatePolicy} />;

  if (!currentUser) {
    return (
      <AuthScreen
        notice={signedOutNotice}
        onLoginSuccess={(u) => {
          setWantsLogin(false);
          setSignedOutNotice(null);
          handleLoginSuccess(u);
        }}
        onLog={addLog}
      />
    );
  }

  // 2. Wait until the profile is loaded and a saved session has been handed back to the main process
  if (!onboardingLoaded || !sessionReady) {
    return (
      <div className="min-h-screen bg-canvas flex flex-col items-center justify-center p-4 select-none" role="status">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="size-5 text-fg-muted animate-spin" aria-hidden="true" />
          <p className="text-body font-strong text-fg">Loading your Nomadic workspace…</p>
        </div>
      </div>
    );
  }

  // 3. Check if user already completed onboarding
  const userHasCompletedOnboarding = Boolean(
    currentUser?.onboardingCompleted ||
    profile.onboardingCompleted
  );

  // If new user (has NOT completed onboarding) or user requested setup, show Onboarding
  if (!userHasCompletedOnboarding || showOnboarding) {
    const SetupFlow = IS_MOBILE ? MobileOnboarding : Onboarding;
    return (
      <SetupFlow
        initialProfile={profile}
        currentUser={currentUser}
        onComplete={(completedProfile) => {
          setProfile({ ...completedProfile, onboardingCompleted: true });
          setShowOnboarding(false);
          const mode = completedProfile.workspaceMode || 'unified';
          setWorkspaceModeState(mode);
          try {
            prefs.setWorkspaceMode(mode);
            prefs.setLastCalibrated(new Date().toISOString().split('T')[0]);
            if (completedProfile.targetOpportunityType) {
              prefs.setOppType(completedProfile.targetOpportunityType);
            }
            if (currentUser) {
              const updated = { ...currentUser, onboardingCompleted: true };
              setCurrentUser(updated);
              prefs.setUser(updated);
            }
          } catch {}
          setActiveTrack(mode === 'seeker_only' ? 'seeker' : 'learner');
          setActiveTab('home');
        }}
      />
    );
  }

  const pages = (
    <>
            {/* Phone: Home is the News page and the dashboard sits under More. Desktop keeps its Home dashboard; News is a Jobs page. */}
            {(activeTab === 'news' || (activeTab === 'home' && IS_MOBILE)) && <NewsView onNavigate={handleNavigate} />}

            {(activeTab === 'dashboard' || (activeTab === 'home' && !IS_MOBILE)) && (
              <HomeView profile={profile} currentUser={currentUser} workspaceMode={workspaceMode} onNavigate={handleNavigate} />
            )}

            {activeTab === 'learner-roadmaps' && (
              <LearnView
                initialTab={tabIntent}
                currentUser={currentUser}
                suggestedRole={profile.desiredTitle}
                onOpenUpgrade={openUpgrade}
                onLog={addLog}
              />
            )}

            {activeTab === 'learner-resources' && isTabEnabled('learner-resources') && (
              <ResourceVaultView
                currentUser={currentUser}
                onOpenUpgrade={openUpgrade}
                onLog={addLog}
              />
            )}

            {activeTab === 'learner-interview-prep' && (
              <PracticeView
                currentUser={currentUser}
                onOpenUpgrade={openUpgrade}
                onLog={addLog}
              />
            )}

            {activeTab === 'learner-projects' && (
              <ProjectsView onOpenRoadmapProjects={() => handleNavigate('learner-roadmaps', 'projects')} />
            )}

            {activeTab === 'opportunities' && isTabEnabled('opportunities') && (
              <OpportunityBoardView
                profile={profile}
                onLog={addLog}
              />
            )}

            {activeTab === 'feed' && (
              <FeedView
                profile={profile}
                onUpdateProfile={setProfile}
                onLog={addLog}
                onNavigateToOutreach={(company) => {
                  setOutreachTargetCompany(company);
                  setActiveTab('outreach');
                }}
                currentUser={currentUser}
                onOpenUpgrade={openUpgrade}
                initialSearch={tabIntent?.startsWith('search:') ? tabIntent.slice(7) : null}
                onOpenTracker={IS_MOBILE ? () => handleNavigate('applications') : undefined}
              />
            )}

            {activeTab === 'outreach' && (isTabEnabled('outreach')
              ? <OutreachView profile={profile} onLog={addLog} initialCompany={outreachTargetCompany} />
              : <OutreachComingSoon />)}

            {activeTab === 'applications' && (
              <ApplicationsView onBrowseJobs={() => setActiveTab('feed')} />
            )}

            {activeTab === 'logs' && (
              <div className="flex flex-col gap-4">
                <PageHeader
                  title="Activity"
                  description="What Nomadic did during this session: applications, sync and learning."
                  actions={<Button size="sm" variant="secondary" disabled={logs.length === 0} onClick={() => setLogs([])}>Clear</Button>}
                />
                {logs.length === 0 ? (
                  <EmptyState bordered title="No activity yet" description="Apply to a job or open a lesson and the steps show up here." />
                ) : (
                  <ol className="max-h-[600px] overflow-y-auto rounded-md border border-line bg-surface font-mono text-caption text-fg-muted">
                    {logs.map((lg, i) => (
                      <li key={i} className="border-b border-line px-4 py-2 leading-relaxed last:border-b-0">{lg}</li>
                    ))}
                  </ol>
                )}
              </div>
            )}

            {activeTab === 'help' && <HelpView onStartTour={IS_MOBILE ? undefined : startTour} />}

            {activeTab === 'answers' && (
              <AnswersView profile={profile} onSaveProfile={handleSaveProfile} saving={savingProfile} onLog={addLog} />
            )}

            {(activeTab === 'profile' || activeTab === 'settings') && (
              <ProfileView
                profile={profile}
                onSaveProfile={handleSaveProfile}
                saving={savingProfile}
                onLog={addLog}
                currentUser={currentUser}
                onNavigateTab={handleNavigate}
                onLogout={handleLogout}
                onRerunOnboarding={() => setShowOnboarding(true)}
                onOpenUpgrade={BETA_ALL_MAX_PLAN ? undefined : () => handleOpenUpgrade('')}
                initialSection={tabIntent}
              />
            )}

            {Boolean(activeTab && activeTab.startsWith('admin')) && (
              <AdminView currentUser={currentUser} />
            )}

            {/* Safe fallback: an unknown tab (e.g. a stale preference) shows Home */}
            {!['home', 'learner-roadmaps', 'learner-resources', 'learner-interview-prep', 'learner-projects', 'opportunities', 'feed', 'outreach', 'applications', 'logs', 'help', 'answers', 'profile', 'settings', 'more', 'dashboard', 'news'].includes(activeTab) && !activeTab.startsWith('admin') && (
              IS_MOBILE
                ? <NewsView onNavigate={handleNavigate} />
                : <HomeView profile={profile} currentUser={currentUser} workspaceMode={workspaceMode} onNavigate={handleNavigate} />
            )}

            {activeTab === 'more' && (
              <MoreView
                user={currentUser}
                onNavigate={handleNavigate}
                onOpenUpgrade={BETA_ALL_MAX_PLAN || normalizeTier(currentUser?.tier || currentUser?.subscription_tier) === 'max' ? undefined : () => handleOpenUpgrade()}
                onLogout={handleLogout}
              />
            )}
    </>
  );

  if (IS_MOBILE) {
    return (
      <MobileShell activeTab={activeTab} onSelectTab={handleNavigate}>
        <div key={activeTab} className="w-full animate-in fade-in duration-150 ease-out">{pages}</div>
        {!BETA_ALL_MAX_PLAN && (
          <UpgradeDialog
            open={showUpgradeModal}
            onOpenChange={setShowUpgradeModal}
            feature={upgradeFeature || undefined}
            email={currentUser?.email}
          />
        )}
      </MobileShell>
    );
  }

  return (
    <AppShell
      className="h-screen"
      sidebarCollapsed={sidebarCollapsed}
      sidebar={
        <Sidebar
          workspaceMode={workspaceMode}
          activeTab={activeTab}
          onSelectTab={handleNavigate}
          currentUser={currentUser}
          onToggleCollapsed={toggleSidebar}
          onOpenUpgrade={BETA_ALL_MAX_PLAN ? undefined : () => handleOpenUpgrade()}
          onOpenSearch={() => setShowCommandPalette(true)}
          onLogout={handleLogout}
          theme={theme}
          onThemeChange={setTheme}
        />
      }
      mainClassName={
        activeTab === 'profile' || activeTab === 'settings' || Boolean(activeTab && activeTab.startsWith('admin'))
          ? 'overflow-hidden flex flex-col'
          : 'overflow-y-auto p-5 md:p-8'
      }
    >
      <>
        {tourOpen ? <ProductTour workspaceMode={workspaceMode} onClose={closeTour} /> : <WhatsNewDialog />}
        <ReviewDialog email={currentUser?.email ?? null} enabled={!tourOpen} />
        {/* Dynamic Sub-view Container */}
        <div key={activeTab} className={`w-full ${
            activeTab === 'profile' || activeTab === 'settings' || Boolean(activeTab && activeTab.startsWith('admin'))
              ? 'h-full flex-1 flex flex-col overflow-hidden'
              : 'max-w-6xl mx-auto animate-in fade-in duration-150 ease-out'
          }`}>
            {pages}
          </div>

        {!BETA_ALL_MAX_PLAN && (
          <UpgradeDialog
            open={showUpgradeModal}
            onOpenChange={setShowUpgradeModal}
            feature={upgradeFeature || undefined}
            email={currentUser?.email}
          />
        )}

        {showCommandPalette && (
          <CommandPalette
            isOpen={showCommandPalette}
            onClose={() => setShowCommandPalette(false)}
            onSelectTab={handleNavigate}
            isAdmin={currentUser?.role === 'admin'}
            theme={theme}
            onThemeChange={setTheme}
            onToggleSidebar={toggleSidebar}
            onOpenUpgrade={BETA_ALL_MAX_PLAN || normalizeTier(currentUser?.tier || currentUser?.subscription_tier) === 'max' ? undefined : () => handleOpenUpgrade()}
            onLogout={handleLogout}
            onStartTour={startTour}
          />
        )}

        {/* ── Max-Exclusive Autonomous Assistant on Steroids (Bottom-Right) ── */}
        {FEATURES.assistant && (
          <NomadicAssistant
            currentUser={currentUser}
            onNavigateTab={handleNavigate}
            onTriggerAutoApply={(_urls) => handleNavigate('feed')}
            onOpenUpgrade={BETA_ALL_MAX_PLAN ? undefined : (feat) => handleOpenUpgrade(feat)}
            onLog={addLog}
          />
        )}
      </>
    </AppShell>
  );
}
