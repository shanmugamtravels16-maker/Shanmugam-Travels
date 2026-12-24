import React from 'react';
import { BRAND_CONTACT } from '../data/travelData';

export const BrandLogoMark: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const dim = size === 'sm' ? 'h-9 w-9' : 'h-12 w-12';
  return (
    <span
      className={`inline-flex ${dim} shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#E6B44C]/60 bg-[#0B344D]`}
    >
      <img
        src={BRAND_CONTACT.logoUrl}
        alt="Shanmugam Travels and Tourism logo"
        className="h-full w-full scale-[2.05] object-cover object-[50%_40%]"
      />
    </span>
  );
};

export const BrandLogoHero: React.FC = () => (
  <img
    src={BRAND_CONTACT.transparentLogoUrl}
    alt="Shanmugam Travels and Tourism"
    className="mx-auto h-auto w-36 select-none drop-shadow-[0_6px_20px_rgba(0,0,0,0.45)] sm:w-44 lg:w-48"
  />
);

export const BrandLogoFull: React.FC = () => (
  <img
    src={BRAND_CONTACT.transparentLogoUrl}
    alt="Shanmugam Travels and Tourism emblem"
    className="h-auto w-44 select-none sm:w-48"
  />
);
