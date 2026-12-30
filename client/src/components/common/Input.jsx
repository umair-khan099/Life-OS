export function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-xs font-medium text-white/60">{label}</span>}
      <input
        className={`w-full rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent/70 focus:bg-white/[0.07] transition ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-rose-400">{error}</span>}
    </label>
  );
}

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-xs font-medium text-white/60">{label}</span>}
      <textarea
        className={`w-full rounded-2xl bg-white/[0.05] border border-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-accent/70 focus:bg-white/[0.07] transition resize-none ${className}`}
        {...props}
      />
      {error && <span className="text-xs text-rose-400">{error}</span>}
    </label>
  );
}

export function Select({ label, children, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label && <span className="text-xs font-medium text-white/60">{label}</span>}
      <select
        className={`w-full rounded-2xl bg-[#1A1E1B] border border-white/10 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-accent/70 transition ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
