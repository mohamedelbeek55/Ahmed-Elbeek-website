import { MessageSquare, RefreshCw, ShieldCheck, Target } from "lucide-react";
import type { SiteContent, WhyUsItem } from "@/content/types";
import { SectionHeader } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface WhyUsSectionProps {
  content: SiteContent;
}

function WhyUsIcon({ icon }: { icon: WhyUsItem["icon"] }) {
  const props = {
    className: "h-[22px] w-[22px] text-[#F4585E]",
    strokeWidth: 1.65,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "target":
      return <Target {...props} />;
    case "message":
      return <MessageSquare {...props} />;
    case "workflow":
      return <RefreshCw {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
  }
}

export function WhyUsSection({ content }: WhyUsSectionProps) {
  return (
    <section
      id="why-us"
      aria-labelledby="why-us-heading"
      className="scroll-mt-20 bg-[#0A0A0A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 min-[390px]:px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            eyebrow={content.whyUs.eyebrow}
            heading={content.whyUs.heading}
            headingId="why-us-heading"
          />
        </RevealOnScroll>

        <RevealOnScroll delayMs={80}>
          <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[16px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
            {content.whyUs.items.map((item) => (
              <article
                key={item.id}
                className="flex flex-col bg-[#1A1A1A] p-6"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#0A0A0A]/70">
                  <WhyUsIcon icon={item.icon} />
                </div>

                <h3 className="mt-5 text-[18px] font-bold leading-snug text-[#F5F5F5]">
                  {item.title}
                </h3>

                <p className="mt-2 text-[15px] leading-[1.7] text-[#A3A3A3]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
