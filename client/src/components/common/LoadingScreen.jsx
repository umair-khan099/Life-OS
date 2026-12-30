export function LoadingScreen({ message = 'Loading your 2027 workspace...' }) {
  return (
    <div className="min-h-screen bg-obsidian flex flex-col items-center justify-center gap-4">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-white/10" />
        <div className="absolute inset-0 rounded-full border-2 border-t-accent animate-spin" />
      </div>
      <p className="text-sm text-white/50 font-medium">{message}</p>
    </div>
  );
}
