import type { SiteContent } from "@/content/types";
import { SectionHeader } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface ProcessSectionProps {
  content: SiteContent;
}

export function ProcessSection({ content }: ProcessSectionProps) {
  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="scroll-mt-20 border-y border-line bg-page-alt py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 min-[390px]:px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            eyebrow={content.process.eyebrow}
            heading={content.process.heading}
            headingId="process-heading"
            description={content.process.description}
          />
        </RevealOnScroll>

        {/* Mobile Vertical Timeline + Desktop Horizontal 4-Step Timeline */}
        <div className="relative mt-10 lg:mt-12">
          {/* Desktop horizontal connector line linking step nodes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-6 hidden h-[2px] bg-line-strong lg:block"
          />

          <ol className="relative space-y-6 before:absolute before:bottom-6 before:start-[23px] before:top-6 before:w-[2px] before:bg-line-strong lg:grid lg:grid-cols-4 lg:gap-6 lg:space-y-0 lg:before:hidden">
            {content.process.steps.map((step, index) => (
              <li key={step.number} className="relative">
                <RevealOnScroll delayMs={index * 75} className="h-full">
                  <div className="flex h-full items-start gap-4 lg:flex-col lg:gap-5">
                    {/* Step Node */}
                    <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-line bg-card text-[15px] font-extrabold text-accent tabular-nums ring-4 ring-page-alt">
                      {step.number}
                    </div>

                    {/* Step Card */}
                    <div className="flex-1 rounded-[16px] border border-line bg-card p-5 sm:p-6 lg:w-full">
                      <h3 className="text-[18px] font-bold leading-snug text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-[1.7] text-body">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
