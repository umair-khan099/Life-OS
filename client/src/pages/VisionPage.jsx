import { useCallback, useEffect, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Target } from 'lucide-react';
import { visionService } from '../services/visionService';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/common/Button';
import { EmptyState } from '../components/common/EmptyState';
import { GoalPosterCard } from '../components/vision/GoalPosterCard';
import { GoalModal } from '../components/vision/GoalModal';
import { ManifestWordsCard } from '../components/vision/ManifestWordsCard';
import { SavingsJarsCard } from '../components/vision/SavingsJarsCard';
import { TravelBucketCard } from '../components/vision/TravelBucketCard';
import { FutureLetterCard } from '../components/vision/FutureLetterCard';
import { VisionBoardCard } from '../components/vision/VisionBoardCard';

export function VisionPage() {
  const toast = useToast();
  const { workspaceVersion } = useOutletContext();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [goalModalOpen, setGoalModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  const load = useCallback(async () => {
    try {
      const res = await visionService.getOverview();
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

  async function handleSaveGoal(payload) {
    try {
      if (editingGoal?._id) {
        await visionService.updateGoal(editingGoal._id, payload);
        toast.success('Goal updated.');
      } else {
        await visionService.createGoal(payload);
        toast.success('Goal poster created!');
      }
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteGoal(id) {
    try {
      await visionService.deleteGoal(id);
      toast.success('Goal deleted.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleToggleMilestone(goalId, milestoneId) {
    try {
      await visionService.toggleMilestone(goalId, milestoneId);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleUpdateWords(payload) {
    try {
      await visionService.updateWords(payload);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateJar(payload) {
    try {
      await visionService.createJar(payload);
      toast.success('Savings jar created.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleJarDelta(id, delta) {
    try {
      await visionService.updateJar(id, { delta });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteJar(id) {
    try {
      await visionService.deleteJar(id);
      toast.success('Savings jar removed.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreatePlace(payload) {
    try {
      await visionService.createPlace(payload);
      toast.success('Destination added.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCyclePlace(id, status) {
    try {
      await visionService.updatePlace(id, { status });
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeletePlace(id) {
    try {
      await visionService.deletePlace(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleSaveLetter(payload) {
    try {
      await visionService.updateLetter(payload);
      toast.success(payload.sealed ? 'Letter sealed for Dec 31, 2027.' : 'Letter saved.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleCreateBoardItem(payload) {
    try {
      await visionService.createBoardItem(payload);
      toast.success('Added to vision board.');
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  async function handleDeleteBoardItem(id) {
    try {
      await visionService.deleteBoardItem(id);
      await load();
    } catch (err) {
      toast.error(err.message);
    }
  }

  const goals = data?.goals || [];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Vision</p>
          <h1 className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight mt-0.5">
            Every goal gets a poster
          </h1>
          <p className="text-sm text-white/50 mt-1">
            Personal goals, manifesting words, savings jars, travel bucket list & future letter.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingGoal(null);
            setGoalModalOpen(true);
          }}
        >
          <Plus className="w-4 h-4" />
          Add goal
        </Button>
      </div>

      {/* Goal Poster Grid */}
      {loading && !data ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((k) => (
            <div key={k} className="h-80 rounded-3xl bg-white/[0.04] animate-pulse" />
          ))}
        </div>
      ) : goals.length === 0 ? (
        <div className="glass-card rounded-3xl py-10">
          <EmptyState
            icon={Target}
            title="No 2027 goals yet"
            description="Create your first goal poster with a clear next step and milestones."
            action={
              <Button
                onClick={() => {
                  setEditingGoal(null);
                  setGoalModalOpen(true);
                }}
              >
                <Plus className="w-4 h-4" />
                Create my first goal
              </Button>
            }
          />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {goals.map((g) => (
            <GoalPosterCard
              key={g._id}
              goal={g}
              onEdit={(goal) => {
                setEditingGoal(goal);
                setGoalModalOpen(true);
              }}
              onToggleMilestone={handleToggleMilestone}
            />
          ))}
        </div>
      )}

      {/* Manifesting Words */}
      <ManifestWordsCard
        selected={data?.manifestWords || []}
        customWords={data?.customWords || []}
        wordPool={data?.wordPool || []}
        onUpdate={handleUpdateWords}
      />

      {/* Savings + Travel */}
      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <SavingsJarsCard
          jars={data?.jars || []}
          currency={data?.currency || 'USD'}
          onCreate={handleCreateJar}
          onDelta={handleJarDelta}
          onDelete={handleDeleteJar}
        />
        <TravelBucketCard
          places={data?.places || []}
          onCreate={handleCreatePlace}
          onCycleStatus={handleCyclePlace}
          onDelete={handleDeletePlace}
        />
      </div>

      {/* Vision Board */}
      <VisionBoardCard
        items={data?.boardItems || []}
        onCreate={handleCreateBoardItem}
        onDelete={handleDeleteBoardItem}
      />

      {/* Sealed Future Letter */}
      <FutureLetterCard letter={data?.futureLetter} onSave={handleSaveLetter} />

      <GoalModal
        open={goalModalOpen}
        onClose={() => setGoalModalOpen(false)}
        initial={editingGoal}
        onSave={handleSaveGoal}
        onDelete={handleDeleteGoal}
      />
    </div>
  );
}
