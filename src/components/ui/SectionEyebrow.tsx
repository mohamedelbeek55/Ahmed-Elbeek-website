interface SectionEyebrowProps {
  eyebrow: string;
  heading: string;
  headingId: string;
  description?: string;
  maxWidthClass?: string;
}

export function SectionHeader({
  eyebrow,
  heading,
  headingId,
  description,
  maxWidthClass = "max-w-[700px]",
}: SectionEyebrowProps) {
  return (
    <div className={maxWidthClass}>
      <p className="flex items-center gap-2.5 text-[13px] font-bold text-[#F4585E] sm:text-[14px]">
        <span aria-hidden="true" className="h-[2px] w-6 rounded-full bg-[#B51219]" />
        {eyebrow}
      </p>
      <h2
        id={headingId}
        className="mt-3 text-[28px] font-extrabold leading-[1.25] text-[#F5F5F5] sm:text-[34px] lg:text-[40px]"
      >
        {heading}
      </h2>
      {description && (
        <p className="mt-4 text-[15px] leading-[1.75] text-[#A3A3A3] sm:text-[16px]">
          {description}
        </p>
      )}
    </div>
  );
}
