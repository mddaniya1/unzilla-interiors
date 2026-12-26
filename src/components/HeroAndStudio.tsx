import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { SITE_CONFIG } from '../data/siteData';
import { ArrowCircleButton, CasaImage } from './ui/CasaPrimitives';

interface HeroAndStudioProps {
  onExploreWork: () => void;
}

export const HeroSection: React.FC<HeroAndStudioProps> = ({ onExploreWork }) => {
  const words = SITE_CONFIG.hero.headline.split(' ');

  return (
    <section
      id="top"
      className="relative flex h-screen min-h-[680px] w-full flex-col bg-[#F5F1EA] p-6 max-[809px]:h-[80vh] max-[809px]:min-h-[560px] max-[809px]:p-3"
    >
      <div className="relative flex flex-1 flex-col justify-end overflow-hidden rounded-[32px] bg-[#EAE2D4] p-6 max-[809px]:rounded-[24px] max-[809px]:p-4">
        {/* Background Hero Interior Photography with warm Charcoal Grey gradient scrim */}
        <motion.div
          initial={{ scale: 1.07, opacity: 0.75 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 z-0"
        >
          <CasaImage
            src={SITE_CONFIG.hero.image}
            alt="Unzilla Interiors contemporary luxury minimalist living room with warm ambient cove lighting"
            className="h-full w-full"
            priority
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(44,42,41,0) 0%, rgba(44,42,41,0.28) 45%, rgba(44,42,41,0.78) 100%)',
            }}
          />
        </motion.div>

        {/* Bottom Content Stack */}
        <div className="relative z-10 flex w-full flex-col gap-8 max-[809px]:gap-5">
          {/* Meta Row: Left Subheadline & Right CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-row items-end justify-between gap-8 max-[809px]:flex-col max-[809px]:items-start max-[809px]:gap-4"
          >
            <p className="casa-body-lg max-w-[440px] text-[#F5F1EA]">
              {SITE_CONFIG.hero.description}
            </p>
            <ArrowCircleButton
              label={SITE_CONFIG.hero.ctaLabel}
              onClick={onExploreWork}
              variant="light"
            />
          </motion.div>

          {/* Edge-to-Edge Display Headline */}
          <h1 className="w-full select-none whitespace-nowrap font-display text-[clamp(28px,7.6vw,60px)] font-normal leading-[0.88em] tracking-[-0.06em] text-[#F5F1EA] min-[810px]:text-[clamp(54px,7.8vw,118px)]">
            {words.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0.001, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.1 + idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mr-[0.2em] inline-block last:mr-0"
              >
                {word}
              </motion.span>
            ))}
          </h1>
        </div>
      </div>
    </section>
  );
};

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
}

const RevealWord: React.FC<RevealWordProps> = ({ word, index, total, progress }) => {
  const start = index / total;
  const end = Math.min(1, start + 1.8 / total);
  const opacity = useTransform(progress, [start, end], [0.28, 1]);

  return (
    <motion.span style={{ opacity }} className="mr-[0.26em] inline-block">
      {word}
    </motion.span>
  );
};

export const StudioSection: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start 82%', 'end 55%'],
  });

  const descriptionWords = SITE_CONFIG.studio.description.split(' ');

  return (
    <section
      id="studio"
      className="flex w-full flex-col items-center justify-start bg-[#F5F1EA] px-6 py-[128px] max-[999px]:py-[96px] max-[809px]:px-3 max-[809px]:py-[64px]"
    >
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative flex w-full max-w-[1152px] flex-col items-center justify-start gap-10 overflow-hidden rounded-[32px] bg-[#2C2A29] px-16 py-24 text-center max-[999px]:px-10 max-[999px]:py-20 max-[809px]:gap-[28px] max-[809px]:rounded-[32px] max-[809px]:px-6 max-[809px]:py-14"
      >
        <div className="casa-noise pointer-events-none absolute inset-0 opacity-20" />

        <p className="relative z-10 text-center font-display text-[14px] font-bold leading-[1.3em] tracking-[0.04em] text-[#C9AD7E]">
          {SITE_CONFIG.studio.label}
        </p>

        <div className="relative z-10 flex w-full max-w-[900px] flex-col items-center">
          <h2 className="casa-h2 w-full max-w-[850px] text-center !text-[#F5F1EA]">
            {SITE_CONFIG.studio.heading}
          </h2>
        </div>

        <p className="relative z-10 w-full max-w-[660px] text-center font-body text-[15px] font-normal leading-[1.6em] tracking-[0em] text-[#EAE2D4] min-[810px]:text-[19px] min-[1000px]:text-[22px]">
          {descriptionWords.map((word, idx) => (
            <RevealWord
              key={`${word}-${idx}`}
              word={word}
              index={idx}
              total={descriptionWords.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </motion.div>
    </section>
  );
};
