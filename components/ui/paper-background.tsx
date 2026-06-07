export function PaperBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-cream" />
      <div className="absolute inset-0 grain opacity-[0.025] mix-blend-multiply" />
      <div className="absolute -top-32 -right-24 h-[34rem] w-[34rem] rounded-full bg-peach/70 blur-[120px]" />
      <div className="absolute top-1/2 -left-32 h-[30rem] w-[30rem] rounded-full bg-blush-soft/55 blur-[130px]" />
      <div className="absolute bottom-0 right-1/4 h-[28rem] w-[28rem] rounded-full bg-coral/15 blur-[130px]" />
    </div>
  );
}
