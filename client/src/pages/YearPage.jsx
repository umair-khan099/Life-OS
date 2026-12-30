import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ClipboardCheck } from 'lucide-react';
import { yearService } from '../services/yearService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { MonthGridCard } from '../components/year/MonthGridCard';
import { MonthPlanModal } from '../components/year/MonthPlanModal';
import { QuarterlyRoadmap } from '../components/year/QuarterlyRoadmap';
import { ImportantDatesCard } from '../components/year/ImportantDatesCard';
import { MonthlyReviewModal } from '../components/year/MonthlyReviewModal';
import { LifeCheckCard } from '../components/year/LifeCheckCard';
import { JoyListCard } from '../components/year/JoyListCard';

export function YearPage() {
  const { user } = useAuth();
  const toast = useToast();
  const { workspaceVersion } = useOutletContext();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState(null);
  const [reviewOpen, setReviewOpen] = useState(false);
  const [reviewMonth, setReviewMonth] = useState(new Date().getMonth() + 1);

  const load = useCallback(async () => {
    try {
      const res = await yearService.getOverview(2027);
      setData(res);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load, workspaceVersion]);

  async function handleCreatePlan(month, title) {
    try {
      await yearService.createMonthPlan({ year: 2027, month, title });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleTogglePlan(plan) {
    try {
      await yearService.updateMonthPlan(plan._id, { completed: !plan.completed });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeletePlan(id) {
    try {
      await yearService.deleteMonthPlan(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateDate(payload) {
    try {
      await yearService.createDate(payload);
      toast.success('Date saved.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteDate(id) {
    try {
      await yearService.deleteDate(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleLoadHolidays() {
    try {
      const res = await yearService.loadHolidayPreset();
      toast.success(res.message);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleSaveReview(month, payload) {
    try {
      await yearService.saveReview(month, payload);
      toast.success('Monthly check-in saved & goal progress updated.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleSaveLifeCheck(payload) {
    try {
      await yearService.saveLifeCheck(payload);
      toast.success('Life check updated.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateJoy(title) {
    try {
      await yearService.createJoy(title);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleToggleJoy(id) {
    try {
      await yearService.toggleJoy(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteJoy(id) {
    try {
      await yearService.deleteJoy(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Year Overview</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
            {user?.yearLine || '2027 is my year'}
          </h1>
          <p className="text-sm text-white/50 mt-1">
            Twelve months, up to three things each. Tap any month to plan it.
          </p>
        </div>

        <Button
          onClick={() => {
            setReviewMonth(new Date().getMonth() + 1);
            setReviewOpen(true);
          }}
        >
          <ClipboardCheck className="w-4 h-4" />
          Monthly check-in
        </Button>
      </div>

      {/* 12-Month Grid */}
      {loading && !data ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((k) => (
            <div key={k} className="h-44 rounded-3xl bg-white/[0.04] animate-pulse" />
          ))}
        </div>
      ) : (
        <MonthGridCard
          monthPlans={data?.monthPlans || []}
          importantDates={data?.importantDates || []}
          onSelectMonth={(m) => setSelectedMonth(m)}
        />
      )}

      {/* Quarterly Roadmap */}
      <QuarterlyRoadmap goals={data?.goals || []} />

      {/* Dates that matter */}
      <ImportantDatesCard
        dates={data?.importantDates || []}
        longWeekends={data?.longWeekends || []}
        onCreate={handleCreateDate}
        onDelete={handleDeleteDate}
        onLoadHolidays={handleLoadHolidays}
      />

      {/* Life Check Radar */}
      <LifeCheckCard
        lifeCheck={data?.lifeCheck}
        lifeAreas={user?.lifeAreas || []}
        onSave={handleSaveLifeCheck}
      />

      {/* 27 Things Joy List */}
      <JoyListCard
        items={data?.joyItems || []}
        onCreate={handleCreateJoy}
        onToggle={handleToggleJoy}
        onDelete={handleDeleteJoy}
      />

      <MonthPlanModal
        open={Boolean(selectedMonth)}
        onClose={() => setSelectedMonth(null)}
        month={selectedMonth}
        plans={(data?.monthPlans || []).filter((p) => p.month === selectedMonth?.num)}
        onCreate={handleCreatePlan}
        onToggle={handleTogglePlan}
        onDelete={handleDeletePlan}
        onOpenReview={(mNum) => {
          setReviewMonth(mNum);
          setReviewOpen(true);
        }}
      />

      <MonthlyReviewModal
        open={reviewOpen}
        onClose={() => setReviewOpen(false)}
        initialMonth={reviewMonth}
        goals={data?.goals || []}
        reviews={data?.reviews || []}
        onSave={handleSaveReview}
      />
    </div>
  );
}
