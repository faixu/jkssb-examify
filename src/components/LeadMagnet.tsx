import React from 'react';
import { LeadMagnetConfig } from '../data/contentConfig';

interface LeadMagnetProps {
  leadMagnet: LeadMagnetConfig;
}

export const LeadMagnet: React.FC<LeadMagnetProps> = ({ leadMagnet }) => {
  return (
    <aside className="mt-10 p-6 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-center">
      <h3 className="text-base font-bold text-[#0F172A] mb-2">{leadMagnet.title}</h3>
      <p className="text-[#475569] text-sm mb-4 max-w-xl mx-auto">
        {leadMagnet.subtitle} Free. No email required.
      </p>
      <a
        href={leadMagnet.pdfUrl}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary inline-flex"
      >
        {leadMagnet.ctaLabel || 'Download PDF'}
      </a>
    </aside>
  );
};
