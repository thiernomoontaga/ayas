interface PlaceholderVisualProps {
  label?: string;
  title: string;
  caption?: string;
  className?: string;
}

export default function PlaceholderVisual({
  label = 'Visuel à remplacer',
  title,
  caption,
  className = '',
}: PlaceholderVisualProps) {
  return (
    <div className={`relative aspect-[4/3] w-full min-w-0 overflow-hidden rounded-2xl sm:rounded-3xl border border-[#3b6fa0]/20 bg-[#0d1835] ${className}`}>
      <div className="ayas-grid absolute inset-0 opacity-45" />
      <div className="absolute inset-x-5 top-5 h-px bg-[#3b6fa0]/30 sm:inset-x-8 sm:top-8" />
      <div className="absolute bottom-5 left-5 top-12 w-px bg-[#3b6fa0]/30 sm:bottom-8 sm:left-8 sm:top-16" />
      <div className="absolute right-5 top-5 h-16 w-16 border border-[#3b6fa0]/25 rotate-12 sm:right-8 sm:top-8 sm:h-24 sm:w-24" />
      <div className="absolute bottom-8 right-6 h-24 w-24 border border-[#3b6fa0]/15 -rotate-6 sm:bottom-10 sm:right-10 sm:h-40 sm:w-40" />
      <div className="relative flex h-full min-w-0 flex-col justify-end p-5 sm:p-8">
        <p className="mb-2 font-manrope text-[10px] uppercase tracking-[0.22em] text-[#3b6fa0] sm:mb-3 sm:text-xs sm:tracking-[0.3em]">
          {label}
        </p>
        <h3 className="max-w-sm font-sora text-lg font-semibold leading-tight text-white sm:text-2xl">
          {title}
        </h3>
        {caption && (
          <p className="mt-2 max-w-sm font-manrope text-xs leading-relaxed text-[#e8edf3]/55 sm:mt-3 sm:text-sm">
            {caption}
          </p>
        )}
      </div>
    </div>
  );
}
