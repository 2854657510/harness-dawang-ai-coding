interface HeaderBarProps {
  compact?: boolean;
}

export function HeaderBar({ compact }: HeaderBarProps) {
  if (compact) {
    return (
      <div className="flex items-center gap-3 px-3 py-2 font-sans text-xs border-b border-gray-700/50 shrink-0">
        <img src="/logo-mark.png" alt="" className="size-4 shrink-0" />
        <span className="text-gray-300 font-medium">大王 AI Coding</span>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4 px-4 py-3 font-sans text-sm">
      <img src="/logo-mark.png" alt="" className="size-7 shrink-0" />
      <span className="text-gray-200 font-semibold">大王 AI Coding</span>
    </div>
  );
}
