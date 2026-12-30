import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Copy, Plus, RotateCcw } from 'lucide-react';
import { weekService } from '../services/weekService';
import { useToast } from '../context/ToastContext';
import { addDays, formatWeekRange, getMondayStr, getTodayStr } from '../utils/dates';
import { Button } from '../components/common/Button';
import { WeekStatsCard } from '../components/week/WeekStatsCard';
import { WeekCalendarGrid } from '../components/week/WeekCalendarGrid';
import { TimeBlockModal } from '../components/week/TimeBlockModal';

export function WeekPage() {
  const toast = useToast();
  const { workspaceVersion } = useOutletContext();

  const [weekStart, setWeekStart] = useState(getMondayStr(getTodayStr()));
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBlock, setEditingBlock] = useState(null);
  const [lastMove, setLastMove] = useState(null);
  const [copying, setCopying] = useState(false);

  const load = useCallback(async () => {
    try {
      const res = await weekService.getWeek(weekStart);
      setData(res);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  }, [weekStart, toast]);

  useEffect(() => {
    load();
  }, [load, workspaceVersion]);

  async function handleSaveBlock(payload) {
    try {
      if (editingBlock?._id) {
        await weekService.updateBlock(editingBlock._id, payload);
        toast.success('Time block updated.');
      } else {
        await weekService.createBlock(payload);
        toast.success('Time block added.');
      }
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteBlock(id) {
    try {
      await weekService.deleteBlock(id);
      toast.success('Time block deleted.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleMoveBlock(block, nextDate, nextStartMinutes) {
    const prev = { date: block.date, startMinutes: block.startMinutes };
    try {
      await weekService.updateBlock(block._id, { date: nextDate, startMinutes: nextStartMinutes });
      setLastMove({ id: block._id, prev, title: block.title });
      toast.success(`Moved "${block.title}".`);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleUndoMove() {
    if (!lastMove) return;
    try {
      await weekService.updateBlock(lastMove.id, lastMove.prev);
      toast.info(`Restored "${lastMove.title}".`);
      setLastMove(null);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCopyLastWeek() {
    setCopying(true);
    try {
      const res = await weekService.copyLastWeek(weekStart);
      toast.success(res.message);
      await load();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setCopying(false);
    }
  }

  const weekRange = data ? formatWeekRange(data.weekStart, data.weekEnd) : 'Loading...';

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Week Planner</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
            {weekRange}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center bg-[#141715] border border-white/10 rounded-full p-1">
            <button
              onClick={() => setWeekStart((s) => addDays(s, -7))}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition"
              aria-label="Previous week"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => setWeekStart(getMondayStr(getTodayStr()))}
              className="px-3 text-xs font-semibold text-white/80 hover:text-accent transition"
            >
              Today
            </button>
            <button
              onClick={() => setWeekStart((s) => addDays(s, 7))}
              className="p-1.5 rounded-full hover:bg-white/10 text-white/75 hover:text-white transition"
              aria-label="Next week"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {lastMove && (
            <Button variant="secondary" size="sm" onClick={handleUndoMove}>
              <RotateCcw className="w-3.5 h-3.5" />
              Undo move
            </Button>
          )}

          <Button variant="secondary" size="sm" onClick={handleCopyLastWeek} disabled={copying}>
            <Copy className="w-3.5 h-3.5" />
            {copying ? 'Copying...' : 'Copy last week'}
          </Button>

          <Button
            size="sm"
            onClick={() => {
              setEditingBlock({ date: getTodayStr(), startMinutes: 540, durationMinutes: 60, category: 'Work' });
              setModalOpen(true);
            }}
          >
            <Plus className="w-4 h-4" />
            Add block
          </Button>
        </div>
      </div>

      {/* Stats */}
      <WeekStatsCard stats={data?.stats} />

      {/* Interactive Drag-and-Drop Calendar */}
      {loading && !data ? (
        <div className="h-[520px] rounded-3xl bg-white/[0.04] animate-pulse" />
      ) : (
        <WeekCalendarGrid
          weekDates={data?.weekDates || []}
          blocks={data?.blocks || []}
          onAddAt={(date, startMinutes) => {
            setEditingBlock({ date, startMinutes, durationMinutes: 60, category: 'Work' });
            setModalOpen(true);
          }}
          onEditBlock={(block) => {
            setEditingBlock(block);
            setModalOpen(true);
          }}
          onMoveBlock={handleMoveBlock}
        />
      )}

      <TimeBlockModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        initial={editingBlock}
        weekDates={data?.weekDates || []}
        onSave={handleSaveBlock}
        onDelete={handleDeleteBlock}
      />
    </div>
  );
}
