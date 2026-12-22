import { useEffect, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Bot,
  ChevronDown,
  ClipboardCheck,
  Flame,
  Headphones,
  LayoutDashboard,
  Layers,
  Menu,
  Mic,
  Moon,
  PenLine,
  PenTool,
  Search,
  Settings,
  Sun,
  X,
} from 'lucide-react';
import type { NavRoute } from '../types';
import { useAppStore } from '../store/useAppStore';

interface NavItem {
  id: NavRoute;
  label: string;
  zh: string;
  icon: typeof LayoutDashboard;
  group: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Tổng quan', zh: '首页', icon: LayoutDashboard, group: 'Học tập' },
  { id: 'lessons', label: 'Lộ trình HSK', zh: '课程', icon: BookOpen, group: 'Học tập' },
  { id: 'flashcards', label: 'Flashcard SRS', zh: '生词', icon: Layers, group: 'Học tập' },
  { id: 'writing', label: 'Luyện viết chữ Hán', zh: '写字', icon: PenTool, group: 'Kỹ năng' },
  { id: 'pinyin', label: 'Pinyin & Nghe', zh: '听力', icon: Headphones, group: 'Kỹ năng' },
  { id: 'speaking', label: 'Luyện nói Micro', zh: '口语', icon: Mic, group: 'Kỹ năng' },
  { id: 'dictionary', label: 'Từ điển HSK 3.0', zh: '词典', icon: Search, group: 'Công cụ' },
  { id: 'ai', label: 'Trợ lý AI Gemini', zh: '助教', icon: Bot, group: 'Công cụ' },
  { id: 'settings', label: 'Cài đặt & Sao lưu', zh: '设置', icon: Settings, group: 'Hệ thống' },
];

const EXAM_SUB_ITEMS: { id: NavRoute; label: string; zh: string; icon: typeof PenLine }[] = [
  { id: 'practice', label: 'Luyện bài tập', zh: '练习', icon: PenLine },
  { id: 'mock_exam', label: 'Thi thử HSK', zh: '模拟', icon: ClipboardCheck },
];

const MOBILE_TABS: { id: NavRoute; shortLabel: string }[] = [
  { id: 'dashboard', shortLabel: 'Trang chủ' },
  { id: 'lessons', shortLabel: 'Bài học' },
  { id: 'flashcards', shortLabel: 'Thẻ SRS' },
  { id: 'dictionary', shortLabel: 'Từ điển' },
];

export function Layout({ children }: { children: ReactNode }) {
  const { route, setRoute, progress, updateSettings, effectiveStreak, todayActivity } = useAppStore();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [examDropdownOpen, setExamDropdownOpen] = useState(true);

  const isExamGroupActive = route === 'practice' || route === 'mock_exam';
  const hasPracticeDraft = Boolean(progress.practiceDraft);
  const pausedMockCount = Object.keys(progress.mockExamDrafts).length;

  useEffect(() => {
    if (isExamGroupActive) setExamDropdownOpen(true);
  }, [isExamGroupActive]);

  useEffect(() => {
    if (!drawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [drawerOpen]);

  const activeNavItem =
    NAV_ITEMS.find((n) => n.id === route) ?? EXAM_SUB_ITEMS.find((n) => n.id === route);
  const isMoreActive = !MOBILE_TABS.some((t) => t.id === route);

  const toggleTheme = () => {
    updateSettings({ theme: progress.settings.theme === 'dark' ? 'light' : 'dark' });
  };

  const navigate = (id: NavRoute) => {
    setRoute(id);
    setDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const groups = ['Học tập', 'Kỹ năng', 'Đánh giá', 'Công cụ', 'Hệ thống'];

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div className="flex items-center justify-between px-5 pt-6 pb-5 border-b border-line">
        <button
          type="button"
          onClick={() => navigate('dashboard')}
          className="flex items-center gap-3 text-left cursor-pointer group"
        >
          <div className="seal-stamp flex h-10 w-10 items-center justify-center rounded-xl font-hanzi text-xl font-bold shrink-0">
            汉
          </div>
          <div>
            <div className="text-base font-bold tracking-tight text-ink group-hover:text-cinnabar transition-colors">
              Hán Ngữ Studio
            </div>
            <div className="text-[11px] font-medium text-ink-muted tracking-wide">
              Chuẩn HSK 3.0 · Cấp 1–6
            </div>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          className="lg:hidden rounded-lg p-1.5 text-ink-secondary hover:bg-subtle cursor-pointer"
          aria-label="Đóng menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groups.map((group) => {
          if (group === 'Đánh giá') {
            return (
              <div key={group}>
                <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                  {group}
                </div>
                <button
                  type="button"
                  onClick={() => setExamDropdownOpen((v) => !v)}
                  className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    isExamGroupActive
                      ? 'text-cinnabar font-semibold bg-cinnabar-soft/50'
                      : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <ClipboardCheck className="h-4 w-4 shrink-0" />
                    <span>Bài tập &amp; Thi thử</span>
                    {(hasPracticeDraft || pausedMockCount > 0) && (
                      <span className="h-2 w-2 rounded-full bg-amber" title="Có bài đang làm dở" />
                    )}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      examDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {examDropdownOpen && (
                  <div className="mt-1 ml-4 pl-3 border-l border-line space-y-0.5">
                    {EXAM_SUB_ITEMS.map((sub) => {
                      const SubIcon = sub.icon;
                      const active = route === sub.id;
                      const hasBadge =
                        (sub.id === 'practice' && hasPracticeDraft) ||
                        (sub.id === 'mock_exam' && pausedMockCount > 0);
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => navigate(sub.id)}
                          className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm font-medium transition-colors cursor-pointer ${
                            active
                              ? 'bg-cinnabar-soft text-cinnabar font-semibold'
                              : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <SubIcon className="h-4 w-4 shrink-0" />
                            <span>{sub.label}</span>
                            {hasBadge && (
                              <span
                                className="rounded-full bg-amber-soft px-1.5 py-0.5 text-[10px] font-bold text-amber"
                                title="Đang làm dở"
                              >
                                Dở
                              </span>
                            )}
                          </span>
                          <span
                            className={`font-hanzi text-xs ${
                              active ? 'text-cinnabar/80' : 'text-ink-muted/60'
                            }`}
                          >
                            {sub.zh}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          }

          const items = NAV_ITEMS.filter((i) => i.group === group);
          return (
            <div key={group}>
              <div className="px-3 mb-1.5 text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                {group}
              </div>
              <div className="space-y-0.5">
                {items.map((item) => {
                  const Icon = item.icon;
                  const active = route === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => navigate(item.id)}
                      className={`w-full flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-cinnabar-soft text-cinnabar font-semibold'
                          : 'text-ink-secondary hover:bg-subtle hover:text-ink'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </span>
                      <span
                        className={`font-hanzi text-xs ${
                          active ? 'text-cinnabar/80' : 'text-ink-muted/60'
                        }`}
                      >
                        {item.zh}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Bottom Streak + Theme */}
      <div className="border-t border-line p-4 space-y-3">
        <div className="flex items-center justify-between rounded-xl bg-subtle px-3.5 py-2.5">
          <div className="flex items-center gap-2">
            <Flame className={`h-4 w-4 ${effectiveStreak > 0 ? 'text-cinnabar' : 'text-ink-muted'}`} />
            <div>
              <div className="text-xs font-bold text-ink">{effectiveStreak} ngày liên tiếp</div>
              <div className="text-[11px] text-ink-muted">
                Hôm nay: {todayActivity}/{progress.settings.dailyGoal} lượt
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface text-ink-secondary hover:text-cinnabar transition-colors cursor-pointer"
            title={progress.settings.theme === 'dark' ? 'Chuyển sang nền sáng' : 'Chuyển sang nền tối'}
            aria-label="Đổi giao diện sáng tối"
          >
            {progress.settings.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-paper text-ink flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 border-r border-line bg-surface z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="relative w-72 max-w-[82vw] bg-surface border-r border-line shadow-2xl h-full z-10">
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Mobile Header */}
        <header className="sticky top-0 z-20 flex lg:hidden items-center justify-between border-b border-line bg-surface/92 backdrop-blur px-3 py-2 pt-safe">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-ink hover:bg-subtle cursor-pointer shrink-0"
              aria-label="Mở menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="seal-stamp flex h-7 w-7 items-center justify-center rounded-lg font-hanzi text-sm font-bold shrink-0">
              汉
            </div>
            <span className="font-bold text-sm tracking-tight truncate">
              {route === 'dashboard' ? 'Hán Ngữ Studio' : activeNavItem?.label ?? 'Hán Ngữ Studio'}
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1 rounded-full bg-cinnabar-soft px-2.5 py-1 text-xs font-semibold text-cinnabar">
              <Flame className="h-3.5 w-3.5" />
              {effectiveStreak}
            </span>
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-secondary hover:bg-subtle cursor-pointer"
              aria-label="Đổi nền sáng tối"
            >
              {progress.settings.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        {/* Page body */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-28 lg:pb-10">
          {children}
        </main>

        {/* Mobile Bottom Quick Nav */}
        <nav className="fixed bottom-0 inset-x-0 z-20 grid grid-cols-5 lg:hidden items-center border-t border-line bg-surface/95 backdrop-blur px-1 pt-1.5 pb-safe">
          {MOBILE_TABS.map((tab) => {
            const item = NAV_ITEMS.find((n) => n.id === tab.id)!;
            const Icon = item.icon;
            const active = route === item.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigate(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 min-h-[54px] rounded-xl px-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-cinnabar-soft text-cinnabar font-semibold'
                    : 'text-ink-muted hover:text-ink'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="leading-tight truncate max-w-full">{tab.shortLabel}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className={`flex flex-col items-center justify-center gap-0.5 min-h-[54px] rounded-xl px-1 py-1 text-[10px] font-medium transition-colors cursor-pointer ${
              isMoreActive
                ? 'bg-cinnabar-soft text-cinnabar font-semibold'
                : 'text-ink-muted hover:text-ink'
            }`}
            aria-label="Mở thêm tính năng"
          >
            <Menu className="h-4 w-4 shrink-0" />
            <span className="leading-tight">Thêm</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
