import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { todayService } from '../services/todayService';
import { addDays, formatReadableDate, getTodayStr } from '../utils/dates';
import { SkyBanner } from '../components/common/SkyBanner';
import { ProgressRing } from '../components/common/ProgressRing';
import { HabitListCard } from '../components/today/HabitListCard';
import { TopThreeCard } from '../components/today/TopThreeCard';
import { BodyMindCard } from '../components/today/BodyMindCard';
import { MoodCloseCard } from '../components/today/MoodCloseCard';
import { ComingUpCard } from '../components/today/ComingUpCard';

export function TodayPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { workspaceVersion } = useOutletContext();

  const [date, setDate] = useState(getTodayStr());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now
          .toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
          .toLowerCase()
      );
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  const load = useCallback(async () => {
    try {
      const res = await todayService.getDashboard(date);
      setData(res);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [date, toast]);

  useEffect(() => {
    load();
  }, [load, workspaceVersion]);

  async function handleToggleHabit(habitId) {
    try {
      const res = await todayService.toggleHabit(habitId, date);
      if (res.allDoneToday) {
        toast.success('All habits done today! Streak extended.');
      }
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateHabit(payload) {
    try {
      await todayService.createHabit(payload);
      toast.success('Habit added.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleUpdateHabit(id, payload) {
    try {
      await todayService.updateHabit(id, payload);
      toast.success('Habit updated.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteHabit(id) {
    try {
      await todayService.deleteHabit(id);
      toast.success('Habit deleted.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateTask(payload) {
    try {
      await todayService.createTask({ ...payload, date });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleToggleTask(task) {
    try {
      await todayService.updateTask(task._id, { completed: !task.completed });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteTask(id) {
    try {
      await todayService.deleteTask(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handlePullFromGoals() {
    try {
      const res = await todayService.pullFromGoals(date);
      toast.info(res.message);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleUpdateLog(patch) {
    try {
      const res = await todayService.updateLog(date, patch);
      setData((prev) => (prev ? { ...prev, log: res.log, progress: res.progress } : prev));
      if (patch.closeDay) toast.success('Day closed! Sleep well.');
    } catch (err) {
      toast.error(err.message);
    }
  }

  const firstName = user?.name?.split(' ')[0] || 'Friend';
  const progress = data?.progress ?? 0;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Signature Sunrise Hero Banner */}
      <SkyBanner
        sunProgress={Math.max(0.18, progress / 100)}
        className="rounded-[2rem] border border-white/10 shadow-2xl min-h-[250px] sm:min-h-[270px]"
      >
        <div className="p-6 sm:p-8 flex flex-col justify-between min-h-[250px] sm:min-h-[270px] bg-gradient-to-t from-black/55 via-black/10 to-black/20">
          {/* Top Row: Date Switcher + Live Clock */}
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 bg-black/30 backdrop-blur-md border border-white/10 rounded-full px-2 py-1">
              <button
                onClick={() => setDate((d) => addDays(d, -1))}
                className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition"
                aria-label="Previous day"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setDate(getTodayStr())}
                className="text-xs sm:text-sm font-medium text-white px-1 hover:text-accent transition"
                title="Jump to today"
              >
                {formatReadableDate(date)}
              </button>
              <button
                onClick={() => setDate((d) => addDays(d, 1))}
                className="p-1 rounded-full hover:bg-white/10 text-white/80 hover:text-white transition"
                aria-label="Next day"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <span className="font-display font-bold text-xl sm:text-2xl text-white/95 tabular-nums drop-shadow">
              {clock}
            </span>
          </div>

          {/* Bottom Row: Greeting + Progress Ring */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-8">
            <div>
              <p className="text-xs sm:text-sm text-white/80 font-medium">
                Rise and shine, {firstName}
              </p>
              <h1 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight leading-[1.02] mt-1 drop-shadow">
                {user?.yearLine || '2027 is my year'}
              </h1>
              <p className="text-xs text-white/75 mt-2.5">
                Day <strong className="text-white tabular-nums">{data?.dayOfYear || 1}</strong> of 365 ·
                Today&apos;s word:{' '}
                <strong className="text-accent uppercase tracking-wide">
                  {data?.wordOfTheDay || user?.wordForYear || 'RISE'}
                </strong>
              </p>
            </div>

            <div className="inline-flex items-center gap-3 self-start sm:self-end bg-black/35 backdrop-blur-md border border-white/10 rounded-2xl px-4 py-2.5">
              <ProgressRing value={progress} size={52} stroke={5} />
              <div>
                <p className="text-xs font-bold text-white">Daily progress</p>
                <p className="text-[11px] text-white/60">
                  {progress >= 80 ? 'Crushing today!' : progress >= 40 ? 'Solid momentum' : 'Tick one thing'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </SkyBanner>

      {loading && !data ? (
        <div className="grid lg:grid-cols-12 gap-5">
          {[1, 2, 3, 4].map((k) => (
            <div key={k} className="lg:col-span-6 h-56 rounded-3xl bg-white/[0.04] animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Left column: Habits + Coming Up */}
          <div className="lg:col-span-6 space-y-5">
            <HabitListCard
              habits={data?.habits || []}
              fullDayStreak={data?.fullDayStreak || 0}
              onToggle={handleToggleHabit}
              onCreate={handleCreateHabit}
              onUpdate={handleUpdateHabit}
              onDelete={handleDeleteHabit}
            />
            <ComingUpCard dates={data?.upcomingDates || []} />
          </div>

          {/* Right column: Top 3 + Body & Mind + Mood Close */}
          <div className="lg:col-span-6 space-y-5">
            <TopThreeCard
              tasks={data?.tasks || []}
              onToggle={handleToggleTask}
              onCreate={handleCreateTask}
              onDelete={handleDeleteTask}
              onPullFromGoals={handlePullFromGoals}
            />
            <BodyMindCard
              log={data?.log}
              targets={user?.targets}
              onUpdate={handleUpdateLog}
            />
            <MoodCloseCard log={data?.log} onSave={handleUpdateLog} />
          </div>
        </div>
      )}
    </div>
  );
}
