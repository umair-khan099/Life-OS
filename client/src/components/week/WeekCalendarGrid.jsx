import { DndContext, PointerSensor, TouchSensor, useDraggable, useDroppable, useSensor, useSensors } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Plus } from 'lucide-react';
import { formatMinutesToTime, formatShortDay, getTodayStr } from '../../utils/dates';
import { CATEGORY_MAP } from '../../constants/categories';
import { useTheme } from '../../context/ThemeContext';

const START_HOUR = 6; // 6 AM
const END_HOUR = 22; // 10 PM
const HOURS = Array.from({ length: END_HOUR - START_HOUR + 1 }, (_, i) => START_HOUR + i);
const ROW_HEIGHT = 54; // px per hour

function DraggableBlock({ block, onEdit, themeAccent }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: block._id,
    data: { block },
  });

  const topPx = ((block.startMinutes - START_HOUR * 60) / 60) * ROW_HEIGHT;
  const heightPx = Math.max(26, (block.durationMinutes / 60) * ROW_HEIGHT - 2);
  const bg = block.category === 'Work' ? themeAccent : CATEGORY_MAP[block.category]?.hex || '#8E99A2';

  const style = {
    top: `${Math.max(0, topPx)}px`,
    height: `${heightPx}px`,
    backgroundColor: bg,
    transform: CSS.Translate.toString(transform),
    zIndex: isDragging ? 40 : 10,
    opacity: isDragging ? 0.9 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={(e) => {
        e.stopPropagation();
        onEdit(block);
      }}
      className="group absolute left-1 right-1 rounded-xl px-2 py-1 text-[#0B0D0C] shadow-md cursor-pointer select-none overflow-hidden transition-shadow hover:shadow-xl hover:brightness-105"
    >
      <div className="flex items-start justify-between gap-1 h-full">
        <div className="min-w-0 leading-tight">
          <p className="text-[11px] font-bold truncate">{block.title}</p>
          {heightPx >= 36 && (
            <p className="text-[10px] font-medium opacity-75 truncate">
              {formatMinutesToTime(block.startMinutes)} · {block.durationMinutes / 60}h
            </p>
          )}
        </div>
        <button
          {...listeners}
          {...attributes}
          onClick={(e) => e.stopPropagation()}
          className="p-0.5 -mr-1 rounded opacity-50 group-hover:opacity-100 cursor-grab active:cursor-grabbing shrink-0 touch-none"
          aria-label="Drag block"
          title="Drag to move"
        >
          <GripVertical className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

function DroppableSlot({ date, hour, onClick }) {
  const id = `${date}::${hour * 60}`;
  const { setNodeRef, isOver } = useDroppable({ id, data: { date, startMinutes: hour * 60 } });

  return (
    <div
      ref={setNodeRef}
      onClick={onClick}
      style={{ height: `${ROW_HEIGHT}px` }}
      className={`border-b border-white/[0.05] relative group cursor-pointer transition-colors ${
        isOver ? 'bg-accent/20' : 'hover:bg-white/[0.03]'
      }`}
    >
      <span className="opacity-0 group-hover:opacity-100 absolute right-1.5 top-1.5 w-4 h-4 rounded-full bg-white/10 flex items-center justify-center text-white/60 pointer-events-none">
        <Plus className="w-2.5 h-2.5" />
      </span>
    </div>
  );
}

export function WeekCalendarGrid({ weekDates = [], blocks = [], onAddAt, onEditBlock, onMoveBlock }) {
  const { theme } = useTheme();
  const todayStr = getTodayStr();

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 180, tolerance: 6 } })
  );

  function handleDragEnd(event) {
    const { active, over } = event;
    if (!over) return;
    const block = active.data.current?.block;
    const target = over.data.current;
    if (!block || !target) return;
    if (block.date === target.date && block.startMinutes === target.startMinutes) return;
    onMoveBlock(block, target.date, target.startMinutes);
  }

  return (
    <div className="glass-card rounded-3xl overflow-hidden">
      <div className="overflow-x-auto">
        <div className="min-w-[780px]">
          {/* Day Headers */}
          <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-white/[0.08] bg-[#121513] sticky top-0 z-20">
            <div className="p-2" />
            {weekDates.map((d) => {
              const s = formatShortDay(d);
              const isToday = d === todayStr;
              return (
                <div
                  key={d}
                  className={`py-3 px-2 text-center border-l border-white/[0.05] ${
                    isToday ? 'bg-accent-soft' : ''
                  }`}
                >
                  <p className={`text-[10px] font-semibold uppercase tracking-wider ${isToday ? 'text-accent' : 'text-white/45'}`}>
                    {s.weekday}
                  </p>
                  <p className={`font-display font-bold text-lg leading-tight mt-0.5 ${isToday ? 'text-accent' : 'text-white'}`}>
                    {s.day}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Time Grid */}
          <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
            <div className="grid grid-cols-[60px_repeat(7,1fr)]">
              {/* Time labels */}
              <div>
                {HOURS.map((hour) => (
                  <div
                    key={hour}
                    style={{ height: `${ROW_HEIGHT}px` }}
                    className="pr-2 pt-1 text-right text-[10px] font-medium text-white/35 border-b border-white/[0.04]"
                  >
                    {formatMinutesToTime(hour * 60)}
                  </div>
                ))}
              </div>

              {/* 7 Day Columns */}
              {weekDates.map((date) => {
                const dayBlocks = blocks.filter((b) => b.date === date);
                return (
                  <div key={date} className="relative border-l border-white/[0.05]">
                    {HOURS.map((hour) => (
                      <DroppableSlot
                        key={`${date}-${hour}`}
                        date={date}
                        hour={hour}
                        onClick={() => onAddAt(date, hour * 60)}
                      />
                    ))}

                    {dayBlocks.map((block) => (
                      <DraggableBlock
                        key={block._id}
                        block={block}
                        onEdit={onEditBlock}
                        themeAccent={theme.accent}
                      />
                    ))}
                  </div>
                );
              })}
            </div>
          </DndContext>
        </div>
      </div>

      <p className="text-[11px] text-white/40 px-5 py-3 border-t border-white/[0.06]">
        Drag the handle on any block to move it. Click a block to edit or delete, or click any empty slot to add one.
      </p>
    </div>
  );
}
