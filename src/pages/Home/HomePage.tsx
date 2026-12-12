import React from 'react';
import { HeroCollage } from '../../sections/Hero/HeroCollage';
import { DesignsShowcase } from '../../sections/HomeShowcase/DesignsShowcase';
import { TechStuffShowcase } from '../../sections/HomeShowcase/TechStuffShowcase';
import { Marquee } from '../../components/Marquee/Marquee';
import { AboutPreview } from '../../sections/AboutPreview/AboutPreview';

export const HomePage: React.FC = () => {
  return (
    <div className="relative w-full">
      {/* Section 01: Landing Hero */}
      <HeroCollage />

      {/* Divider Ribbon 01: Landing -> Work */}
      <Marquee
        text={[
          'SELECTED WORK',
          'VISUAL DESIGN',
          'EDITORIAL SYSTEMS',
          'ENGINEERING',
          'PORTFOLIO',
        ]}
        variant="sky"
        direction="left"
        speed="normal"
        className="my-4 sm:my-6"
      />

      {/* Section 02: Work Showcase (Designs + Tech Stuff) */}
      <DesignsShowcase />
      <TechStuffShowcase />

      {/* Divider Ribbon 02: Work -> About */}
      <Marquee
        text={[
          'ABOUT ME',
          'STORY & PRACTICE',
          'DESIGN PHILOSOPHY',
          'CRAFT & CODE',
          'AKASH KUNDU',
        ]}
        variant="mint"
        direction="right"
        speed="normal"
        className="my-4 sm:my-6"
      />

      {/* Section 03: About Me Preview */}
      <AboutPreview />
    </div>
  );
};
