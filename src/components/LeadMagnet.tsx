import React from 'react';
import { LeadMagnetConfig } from '../data/contentConfig';

interface LeadMagnetProps {
  leadMagnet: LeadMagnetConfig;
}

export const LeadMagnet: React.FC<LeadMagnetProps> = ({ leadMagnet }) => {
  return (
    <aside className="mt-10 p-6 bg-[#0f172a] border border-[#1e293b] rounded-xl text-center">
      <h3 className="text-base font-semibold text-[#f1f5f9] mb-2">{leadMagnet.title}</h3>
      <p className="text-[#94a3b8] text-sm mb-4 max-w-xl mx-auto">
        {leadMagnet.subtitle} Free. No email required.
      </p>
      <a
        href={leadMagnet.pdfUrl}
        download
        target="_blank"
        rel="noopener noreferrer"
        className="btn-primary inline-block"
      >
        {leadMagnet.ctaLabel || 'Download PDF'}
      </a>
    </aside>
  );
};
