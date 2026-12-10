interface SectionFolioProps {
  chapter: string;
  label: string;
  metaRight: string;
  className?: string;
}

export function SectionFolio({
  chapter,
  label,
  metaRight,
  className = "",
}: SectionFolioProps) {
  return (
    <div className={className}>
      <div
        data-folio-rule
        aria-hidden="true"
        className="mb-3.5 h-px w-full bg-[#1E293B]"
      />
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 border-b border-[#1E293B] pb-3.5">
      <div className="flex shrink-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          className="h-2 w-2 rounded-full bg-[#3B82F6] ring-4 ring-[#3B82F6]/20"
        />
        <span className="folio-label text-[#F8FAFC]">
          {chapter} <span className="mx-1 text-[#334155]">/</span>{" "}
          <span className="text-[#94A3B8]">{label}</span>
        </span>
      </div>

      <div
        aria-hidden="true"
        className="hidden h-px flex-1 bg-[#1E293B] sm:block"
      />

      <span className="text-[10px] font-semibold tracking-[0.14em] text-[#94A3B8] uppercase sm:text-[11px] sm:tracking-[0.18em]">
        {metaRight}
      </span>
      </div>
    </div>
  );
}
