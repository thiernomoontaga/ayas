interface ImageFrameProps {
  src?: string;
  alt: string;
  ratio?: '16/9' | '4/3' | '1/1' | '3/2';
  variant?: 'default' | 'contained' | 'full';
  placeholder?: boolean;
  className?: string;
}

const ratios = {
  '16/9': 'aspect-video',
  '4/3': 'aspect-[4/3]',
  '1/1': 'aspect-square',
  '3/2': 'aspect-[3/2]',
};

export default function ImageFrame({
  src,
  alt,
  ratio = '16/9',
  variant = 'default',
  placeholder = false,
  className = '',
}: ImageFrameProps) {
  const variantClass =
    variant === 'contained'
      ? 'rounded-3xl overflow-hidden border border-[#3b6fa0]/15'
      : variant === 'full'
        ? 'w-full'
        : 'rounded-2xl overflow-hidden border border-[#3b6fa0]/15';

  if (placeholder) {
    return (
      <div
        className={`${ratios[ratio]} ${variantClass} bg-[#0d1835] border-2 border-dashed border-[#3b6fa0]/20 flex items-center justify-center ${className}`}
      >
        <div className="text-center">
          <p className="font-manrope text-xs uppercase tracking-[0.2em] text-[#3b6fa0]/50 mb-2">
            Visuel à remplacer
          </p>
          <p className="font-manrope text-[0.75rem] text-[#e8edf3]/30">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${ratios[ratio]} ${variantClass} bg-[#0d1835] overflow-hidden ${className}`}>
      <img
        src={src}
        alt={alt}
        className="w-full h-full object-cover"
        loading="lazy"
      />
    </div>
  );
}
