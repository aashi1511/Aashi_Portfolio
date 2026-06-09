export function PaperBackground() {
  return (
    <div aria-hidden className="paper-wash pointer-events-none fixed inset-0 -z-10">
      <div className="absolute inset-0 grain opacity-[0.02] mix-blend-multiply" />
    </div>
  );
}
