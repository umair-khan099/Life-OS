export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-8 px-4">
      {Icon && (
        <div className="w-11 h-11 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center text-white/45 mb-3">
          <Icon className="w-5 h-5" />
        </div>
      )}
      <p className="text-sm font-medium text-white/85">{title}</p>
      {description && <p className="text-xs text-white/45 mt-1 max-w-xs">{description}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
