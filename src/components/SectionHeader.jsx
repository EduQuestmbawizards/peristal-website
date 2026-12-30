export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
  dark = false,
  preserveEyebrowCase = false,
}) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`max-w-3xl ${alignment}`}>
      {eyebrow && (
        <span
          className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider mb-4 ${
            preserveEyebrowCase ? '' : 'uppercase'
          } ${
            dark
              ? 'bg-[#54B9B0]/15 text-[#54B9B0] border border-[#54B9B0]/25'
              : 'bg-[#147D83]/10 text-[#147D83] border border-[#147D83]/20'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`text-3xl sm:text-4xl font-bold tracking-tight leading-tight ${
          dark ? 'text-white' : 'text-[#102D46]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            dark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
