import { useState } from 'react';
import { Plus, Quote, Sparkles, Trash2 } from 'lucide-react';
import { Card } from '../common/Card';
import { Button } from '../common/Button';
import { EmptyState } from '../common/EmptyState';

export function VisionBoardCard({ items = [], onCreate, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tag, setTag] = useState('MINDSET');
  const [imageUrl, setImageUrl] = useState('');

  async function handleAdd(e) {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate({
      type: imageUrl.trim() ? 'image' : 'affirmation',
      title: title.trim(),
      content: content.trim(),
      tag: tag.trim().toUpperCase() || '2027',
      imageUrl: imageUrl.trim(),
    });
    setTitle('');
    setContent('');
    setImageUrl('');
    setShowAdd(false);
  }

  return (
    <Card className="p-5 sm:p-6 space-y-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-display font-bold text-xl text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent" />
            Vision Board
          </h3>
          <p className="text-xs text-white/45 mt-1">Quotes, affirmations & visual anchors for 2027.</p>
        </div>
        <Button size="sm" onClick={() => setShowAdd((v) => !v)}>
          <Plus className="w-3.5 h-3.5" />
          Add card
        </Button>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 space-y-2.5 animate-fade-in">
          <div className="grid sm:grid-cols-[1.5fr_1fr] gap-2">
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Headline or affirmation title..."
              className="rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
              required
            />
            <input
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder="Tag (e.g. WORK)"
              className="rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
            />
          </div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={2}
            placeholder="Quote or reminder text..."
            className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent resize-none"
          />
          <input
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="Optional image URL (https://...)"
            className="w-full rounded-xl bg-black/30 border border-white/10 px-3 py-2 text-xs text-white focus:outline-none focus:border-accent"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Pin to board
            </Button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <EmptyState
          icon={Quote}
          title="Pin your 2027 inspiration"
          description="Add a mantra, quote, or image URL to shape your personal vision board."
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {items.map((item) => (
            <div
              key={item._id}
              className="group relative rounded-2xl overflow-hidden bg-white/[0.04] border border-white/10 flex flex-col"
            >
              {item.imageUrl && (
                <div className="h-28 overflow-hidden bg-black/40">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}
              <div className="p-4 flex-1 flex flex-col justify-between gap-2">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded-full bg-accent-soft text-accent text-[9px] font-bold uppercase tracking-wider">
                      {item.tag || '2027'}
                    </span>
                    <button
                      onClick={() => onDelete(item._id)}
                      className="opacity-0 group-hover:opacity-100 text-white/40 hover:text-rose-400 transition"
                      aria-label="Delete card"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h4 className="font-display font-bold text-sm text-white leading-snug">{item.title}</h4>
                  {item.content && <p className="text-xs text-white/55 mt-1 leading-relaxed">{item.content}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
