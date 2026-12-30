import { Modal } from '../common/Modal';
import { SkyBanner } from '../common/SkyBanner';
import { useTheme } from '../../context/ThemeContext';
import { Check } from 'lucide-react';

export function ThemePickerModal({ open, onClose }) {
  const { themes, themeId, setTheme } = useTheme();

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Pick your sky"
      subtitle="Ten atmospheric moods. Switch any time and your horizon updates instantly."
      maxWidth="max-w-xl"
    >
      <div className="grid grid-cols-2 gap-3">
        {themes.map((t, index) => {
          const active = t.id === themeId;
          return (
            <button
              key={t.id}
              onClick={() => setTheme(t.id)}
              className={`group relative rounded-2xl overflow-hidden text-left transition-all ${
                index === 0 ? 'col-span-2' : ''
              } ${
                active
                  ? 'ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[#141715]'
                  : 'border border-white/10 hover:border-white/25'
              }`}
            >
              <SkyBanner themeId={t.id} compact className={index === 0 ? 'h-24' : 'h-20'}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent flex items-end justify-between p-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0 border border-white/20"
                      style={{ backgroundColor: t.accent }}
                    />
                    <span className="text-xs font-semibold text-white">{t.name}</span>
                  </div>
                  {active && (
                    <span className="w-5 h-5 rounded-full bg-accent text-[#0B0D0C] flex items-center justify-center">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                  )}
                </div>
              </SkyBanner>
            </button>
          );
        })}
      </div>
    </Modal>
  );
}
