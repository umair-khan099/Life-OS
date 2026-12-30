import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { BottomNav } from './BottomNav';
import { ThemePickerModal } from '../modals/ThemePickerModal';
import { WorkspaceSettingsModal } from '../modals/WorkspaceSettingsModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { workspaceService } from '../../services/workspaceService';

export function AppShell() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [themesOpen, setThemesOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [togglingSample, setTogglingSample] = useState(false);
  const [workspaceVersion, setWorkspaceVersion] = useState(0);

  const bumpVersion = () => setWorkspaceVersion((v) => v + 1);

  async function handleToggleSample() {
    setTogglingSample(true);
    try {
      const next = !user?.sampleDataEnabled;
      const res = await workspaceService.toggleSample(next);
      updateUser(res.user);
      toast.success(res.message);
      bumpVersion();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setTogglingSample(false);
    }
  }

  return (
    <div className="min-h-screen bg-obsidian text-white">
      <Sidebar
        onOpenThemes={() => setThemesOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <div className="lg:pl-64 flex flex-col min-h-screen">
        <TopBar
          onOpenThemes={() => setThemesOpen(true)}
          onOpenSettings={() => setSettingsOpen(true)}
          onToggleSample={handleToggleSample}
          togglingSample={togglingSample}
        />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-28 lg:pb-12">
          <Outlet context={{ workspaceVersion, bumpVersion, openSettings: () => setSettingsOpen(true) }} />
        </main>
      </div>

      <BottomNav />

      <ThemePickerModal open={themesOpen} onClose={() => setThemesOpen(false)} />
      <WorkspaceSettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onSaved={bumpVersion}
      />
    </div>
  );
}
