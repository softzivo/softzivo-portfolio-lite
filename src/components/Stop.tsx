/** A stop on the line: a ring that sits on the line's center. */
export function Stop({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-7 w-7 rounded-full border-[6px] border-line bg-canvas ${className}`}
    />
  );
}
