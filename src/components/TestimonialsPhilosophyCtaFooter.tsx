import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteData';
import { ArrowCircleButton, CasaImage, SectionLabel } from './ui/CasaPrimitives';

export const PhilosophySection: React.FC = () => {
  return (
    <section
      id="philosophy"
      className="relative flex w-full flex-col items-center overflow-hidden bg-[#F5F1EA] px-6 py-[128px] max-[809px]:px-4 max-[809px]:py-[64px]"
    >
      <div className="relative z-10 flex w-full max-w-[1280px] flex-col gap-[96px] max-[1199px]:gap-[64px]">
        {/* 2-Column Header */}
        <div className="flex flex-row flex-wrap items-end justify-between gap-8 max-[809px]:flex-col max-[809px]:items-start max-[809px]:gap-4">
          <div className="flex flex-col gap-5">
            <SectionLabel>{SITE_CONFIG.philosophy.label}</SectionLabel>
            <h2 className="casa-h2 max-w-[16ch]">{SITE_CONFIG.philosophy.heading}</h2>
          </div>
          <p className="casa-body-lg max-w-[42ch] text-[#2C2A29]/85">
            {SITE_CONFIG.philosophy.subheading}
          </p>
        </div>

        {/* 3 Brand Identity Pillars with Floating Hover Preview Image */}
        <div className="flex w-full flex-col">
          {SITE_CONFIG.philosophy.items.map((item) => (
            <div
              key={item.id}
              className="philosophy-row relative flex w-full flex-row items-center justify-between gap-6 border-b border-[#D4C9B8] px-6 py-6 max-[809px]:flex-col max-[809px]:items-start max-[809px]:gap-4 max-[809px]:px-0 max-[809px]:py-8"
            >
              <h3 className="philosophy-title casa-h3 w-[42%] text-[#6F6052] max-[809px]:w-full">
                {item.title}
              </h3>

              <p className="casa-body w-[46%] text-[#2C2A29] max-[809px]:w-full">
                {item.description}
              </p>

              {/* Floating Hover Preview Image (desktop & tablet only) */}
              <div className="philosophy-hover-image pointer-events-none absolute top-[-88px] bottom-[-53px] left-[calc(50%-120px)] z-20 hidden w-[240px] overflow-hidden rounded-[32px] border border-[#D4C9B8] shadow-xl min-[810px]:block max-[1199px]:right-[250px] max-[1199px]:left-auto">
                <CasaImage src={item.image} alt={item.title} className="h-full w-full" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const ContactCtaSection: React.FC = () => {
  return (
    <section
      id="contact"
      className="flex w-full justify-center bg-[#F5F1EA] px-6 py-8 max-[809px]:px-4"
    >
      <div className="flex h-[673px] w-full max-w-[1280px] flex-row items-center justify-start gap-6 py-24 max-[1199px]:h-auto max-[1199px]:flex-col max-[1199px]:gap-4 max-[1199px]:py-12">
        {/* Left Charcoal Grey (#2C2A29) CTA Panel with Soft Gold accent */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex h-full w-[44%] flex-col items-start justify-between overflow-hidden rounded-[32px] bg-[#2C2A29] p-8 max-[1199px]:h-auto max-[1199px]:w-full max-[809px]:rounded-[24px] max-[809px]:p-6"
        >
          <div className="casa-noise pointer-events-none absolute inset-0 opacity-15" />

          <div className="relative z-10 flex flex-col gap-5">
            <SectionLabel className="!text-[#C9AD7E]">{SITE_CONFIG.cta.label}</SectionLabel>
            <h2 className="casa-h2 max-w-[14ch] !text-[#F5F1EA]">{SITE_CONFIG.cta.heading}</h2>
            <p className="casa-body-lg max-w-[36ch] text-[#EAE2D4]/90">
              {SITE_CONFIG.cta.subheading}
            </p>
          </div>

          <div className="relative z-10 pt-8">
            <ArrowCircleButton
              label={SITE_CONFIG.cta.ctaLabel}
              href={SITE_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="light"
            />
          </div>
        </motion.div>

        {/* Right Architectural Photo Panel */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full flex-1 overflow-hidden rounded-[32px] border border-[#D4C9B8] bg-[#EAE2D4] max-[1199px]:h-[380px] max-[1199px]:w-full max-[809px]:h-[320px] max-[809px]:rounded-[24px]"
        >
          <CasaImage
            src={SITE_CONFIG.cta.rightImage}
            alt="Unzilla Interiors luxury bedroom sanctuary with warm cove lighting and custom headboard"
            className="h-full w-full"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(44,42,41,0) 55%, rgba(44,42,41,0.35) 100%)',
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenProjects: () => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateSection,
  onOpenProjects,
  onOpenContact,
}) => {
  return (
    <footer className="relative w-full overflow-hidden rounded-t-[64px] bg-[#2C2A29] px-8 pt-20 pb-8 text-[#F5F1EA] max-[1199px]:rounded-t-[64px] max-[809px]:rounded-t-[32px] max-[809px]:px-4 max-[809px]:pt-14">
      <div className="casa-noise pointer-events-none absolute inset-0 opacity-20" />

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col">
        {/* Top Lead & Links */}
        <div className="flex flex-wrap items-start justify-between gap-12 pb-20 max-[809px]:flex-col max-[809px]:pb-12">
          {/* Left Lead */}
          <div className="flex min-w-[280px] flex-1 flex-col gap-7">
            <SectionLabel className="!text-[#C9AD7E]">
              {SITE_CONFIG.footer.leadLabel}
            </SectionLabel>
            <h2 className="casa-h2 max-w-[15ch] !text-[#F5F1EA]">
              {SITE_CONFIG.footer.leadHeading}
            </h2>
            <div className="flex flex-col items-start gap-2.5 pt-1">
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[18px] text-[#F5F1EA] underline decoration-[#C9AD7E]/70 underline-offset-4 transition-opacity hover:opacity-80 max-[809px]:text-[15px]"
              >
                <span>WhatsApp ({SITE_CONFIG.contact.phone})</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9AD7E]" />
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] text-[#EAE2D4]/90 transition-opacity hover:underline"
              >
                <span>Instagram ({SITE_CONFIG.contact.instagramHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C9AD7E]" />
              </a>
            </div>
          </div>

          {/* Right Columns: NAVIGATE, CONNECT, STUDIO */}
          <div className="grid grid-cols-3 gap-12 max-[1199px]:gap-8 max-[809px]:w-full max-[809px]:grid-cols-2">
            {/* NAVIGATE */}
            <div className="flex flex-col gap-4">
              <span className="casa-label text-[#C9AD7E]">NAVIGATE</span>
              <nav aria-label="Footer Navigation" className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigateSection('studio')}
                  className="cursor-pointer text-left text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  Studio
                </button>
                <button
                  type="button"
                  onClick={onOpenProjects}
                  className="cursor-pointer text-left text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  Projects
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('expertise')}
                  className="cursor-pointer text-left text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  Expertise
                </button>
                <button
                  type="button"
                  onClick={() => onNavigateSection('philosophy')}
                  className="cursor-pointer text-left text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  Philosophy
                </button>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="cursor-pointer text-left text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  Contact
                </button>
              </nav>
            </div>

            {/* CONNECT */}
            <div className="flex flex-col gap-4">
              <span className="casa-label text-[#C9AD7E]">CONNECT</span>
              <div className="flex flex-col gap-2.5">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-1 text-[15px] tabular-nums text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  <span>{SITE_CONFIG.contact.phone}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C9AD7E]" />
                </a>
                <a
                  href={SITE_CONFIG.contact.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C9AD7E]" />
                </a>
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[15px] text-[#F5F1EA] transition-opacity hover:opacity-75"
                >
                  <span>{SITE_CONFIG.contact.instagramHandle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C9AD7E]" />
                </a>
              </div>
            </div>

            {/* STUDIO */}
            <div className="flex flex-col gap-4 max-[809px]:col-span-2">
              <span className="casa-label text-[#C9AD7E]">STUDIO</span>
              <div className="flex flex-col gap-2 text-[14px] leading-relaxed text-[#EAE2D4]/90">
                <p className="font-medium text-[#F5F1EA]">{SITE_CONFIG.brandShort}</p>
                <p>
                  {SITE_CONFIG.founder} · {SITE_CONFIG.role}
                </p>
                <p>{SITE_CONFIG.contact.location}</p>
                <p className="text-[13px] text-[#EAE2D4]/75">
                  Serving {SITE_CONFIG.contact.serviceAreasLabel}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-row flex-wrap items-center justify-between gap-4 border-t border-[#EAE2D4]/20 pt-6 text-[11px] tracking-[0.04em] text-[#EAE2D4]/80 max-[809px]:flex-col max-[809px]:items-start">
          <span>{SITE_CONFIG.footer.copyright}</span>
          <span>{SITE_CONFIG.footer.descriptor}</span>
          <span>{SITE_CONFIG.footer.tagline}</span>
        </div>
      </div>
    </footer>
  );
};
