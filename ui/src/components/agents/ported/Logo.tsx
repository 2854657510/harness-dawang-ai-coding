export function Logo() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3">
      <img
        src="/logo-mark.png"
        alt="大王 AI Coding"
        className="h-16 w-16"
      />
      <span className="text-lg font-semibold tracking-tight text-[var(--ui-text)]">
        大王 AI Coding
      </span>
    </div>
  );
}
