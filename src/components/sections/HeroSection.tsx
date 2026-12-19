import { getImageProps } from "next/image";
import { COMPANY_CONTACT } from "@/content/contact";
import type { SiteContent } from "@/content/types";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { TrackedLink } from "@/components/ui/TrackedLink";

interface HeroSectionProps {
  content: SiteContent;
}

/**
 * Full-bleed photographic hero (always dark, in both themes).
 * The header floats transparently over it, so the section pulls itself up
 * by the header height. Text sits on the reading side over a soft shade;
 * the ports run along the bottom as a quiet line instead of chips.
 */
export function HeroSection({ content }: HeroSectionProps) {
  const isRtl = content.dir === "rtl";
  const whatsappUrl = COMPANY_CONTACT.getWhatsAppUrl(content.locale);

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    src: "/images/al-awja-yard.jpg",
    alt: "",
    width: 1276,
    height: 537,
    sizes: "100vw",
    priority: true,
  });
  const {
    props: { alt: _mobileAlt, ...mobileImg },
  } = getImageProps({
    src: "/images/site/awja-gate-dusk.jpg",
    alt: "",
    width: 960,
    height: 1280,
    sizes: "100vw",
    priority: true,
  });

  return (
    <section
      id="hero"
      aria-label={content.hero.headlineLine1}
      className="night relative -mt-[70px] flex min-h-[600px] flex-col overflow-hidden bg-page text-ink lg:-mt-[78px] lg:h-[clamp(600px,46vw,760px)]"
    >
      {/* Art direction: the wide yard panorama is too short for phones (it would be
          upscaled ~2x and pixelate), so phones get a sharp portrait of the same
          Al-Awja gate at sunset. Only the matching file is downloaded. */}
      <div className="absolute inset-x-0 top-0 h-[66%] sm:h-[72%] lg:inset-0 lg:h-full">
        <picture>
          <source media="(min-width: 1024px)" srcSet={desktopSrcSet} sizes="100vw" />
          <img
            {...mobileImg}
            alt={content.hero.yardAlt}
            className="absolute inset-0 h-full w-full object-cover object-[50%_62%] lg:object-[50%_70%]"
          />
        </picture>
      </div>

      {/* Mobile shade: photo stays clear on top, text reads on the dark lower half */}
      <div
        aria-hidden="true"
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(to top, #0F0E0C 0%, #0F0E0C 36%, rgba(15,14,12,0.6) 50%, rgba(15,14,12,0.08) 72%), linear-gradient(to bottom, rgba(15,14,12,0.6) 0%, transparent 16%)",
        }}
      />
      {/* Desktop shade: darkest on the reading side */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, rgba(15,14,12,0.9) 0%, rgba(15,14,12,0.72) 34%, rgba(15,14,12,0.12) 62%, rgba(15,14,12,0.05) 100%), linear-gradient(to bottom, rgba(15,14,12,0.62) 0%, rgba(15,14,12,0.25) 12%, transparent 22%), linear-gradient(to top, rgba(15,14,12,0.7) 0%, transparent 25%)",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col px-4 pb-10 pt-[70px] min-[390px]:px-5 sm:px-6 lg:px-8 lg:pb-0 lg:pt-[78px]">
        <div className="flex flex-1 flex-col justify-end pt-60 sm:pt-72 lg:justify-center lg:pt-0">
          <div className={`max-w-[600px] ${isRtl ? "lg:ms-auto" : ""}`}>
            <p className="flex items-center gap-3 text-[14px] font-semibold text-accent sm:text-[15px]">
              <span aria-hidden="true" className="h-px w-8 bg-accent" />
              {content.hero.subheadline}
            </p>

            <h1 className="mt-4 text-[36px] font-extrabold leading-[1.15] text-ink min-[390px]:text-[40px] sm:text-[50px] lg:text-[58px] xl:text-[64px]">
              <span className="block">{content.hero.headlineLine1}</span>
              <span className="block">{content.hero.headlineLine2}</span>
            </h1>

            <p className="mt-5 max-w-[48ch] text-[15.5px] leading-[1.85] text-ink-soft sm:text-[17px] lg:text-[18px]">
              {content.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-7">
              <TrackedLink
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                eventName="whatsapp_click"
                eventData={{ locale: content.locale, location: "hero" }}
                className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-[10px] bg-btn px-7 text-[15.5px] font-bold text-btn-ink transition-colors hover:bg-btn-hover"
              >
                <WhatsAppIcon className="h-[18px] w-[18px]" />
                <span>{content.hero.primaryCta}</span>
              </TrackedLink>

              <a
                href="#services"
                className="inline-flex min-h-[48px] items-center justify-center self-center text-[15.5px] font-bold text-ink sm:self-auto"
              >
                <span className="border-b border-accent pb-1 transition-colors hover:border-ink">
                  {content.hero.secondaryCta}
                </span>
              </a>
            </div>
          </div>
        </div>

        <ul
          aria-label={content.locations.heading}
          className="mt-12 hidden flex-wrap items-center border-t border-ink/15 py-5 text-[14px] font-semibold text-ink-soft md:flex"
        >
          {content.hero.ports.map((port) => (
            <li
              key={port}
              className="border-e border-ink/20 pe-6 me-6 last:me-0 last:border-e-0 last:pe-0"
            >
              {port}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
