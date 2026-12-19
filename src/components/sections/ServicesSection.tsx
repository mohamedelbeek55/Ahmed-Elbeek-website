import { FileCheck2, Layers, PackageCheck, Truck } from "lucide-react";
import type { ServiceItem, SiteContent } from "@/content/types";
import { SectionHeader } from "@/components/ui/SectionEyebrow";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

interface ServicesSectionProps {
  content: SiteContent;
}

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  const props = {
    className: "h-[22px] w-[22px] text-[#F4585E]",
    strokeWidth: 1.65,
    "aria-hidden": true as const,
  };

  switch (icon) {
    case "package":
      return <PackageCheck {...props} />;
    case "file":
      return <FileCheck2 {...props} />;
    case "truck":
      return <Truck {...props} />;
    case "layers":
      return <Layers {...props} />;
  }
}

export function ServicesSection({ content }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-[#0A0A0A] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-4 min-[390px]:px-5 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <SectionHeader
            eyebrow={content.services.eyebrow}
            heading={content.services.heading}
            headingId="services-heading"
          />
        </RevealOnScroll>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-4">
          {content.services.items.map((service, index) => (
            <RevealOnScroll key={service.id} delayMs={index * 70}>
              <article className="group flex h-full flex-col rounded-[16px] border border-white/10 bg-[#1A1A1A] p-6">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-white/10 bg-[#0A0A0A]/70">
                  <ServiceIcon icon={service.icon} />
                </div>

                <h3 className="mt-5 text-[18px] font-bold leading-snug text-[#F5F5F5]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-[15px] leading-[1.7] text-[#A3A3A3]">
                  {service.description}
                </p>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
