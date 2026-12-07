import React from 'react';
import { X, Shield, CheckCircle2, Phone, Mail, Globe, ExternalLink } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F172A]/50 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-policy-heading"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-xl flex flex-col overflow-hidden text-[#475569] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 sm:px-7 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 id="privacy-policy-heading" className="text-base sm:text-lg font-bold text-[#0F172A] m-0">
                Privacy Policy
              </h2>
              <p className="text-xs text-[#475569] m-0">
                FlashMind ExamPrep — JKSSB Mock Tests &amp; MCQ Quiz · Updated 2026
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Privacy Policy"
            className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] transition cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-7 space-y-6 text-xs sm:text-sm leading-relaxed">
          <div className="p-4 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1E3A8A] flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#1D4ED8] shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed m-0">
              This Privacy Policy applies to <strong>FlashMind ExamPrep</strong> accessible at{' '}
              <span className="font-mono font-semibold">https://jkssb-mcq-quiz.ai.studio/</span>. It adheres to Google AdSense
              Publisher Policies, GDPR, and CCPA transparency standards.
            </p>
          </div>

          <section className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">1. Introduction &amp; Scope</h3>
            <p>
              At <strong>FlashMind ExamPrep</strong>, visitor privacy is a priority. This document explains what technical and
              voluntary information may be logged or stored locally when you use our mock examination engine, current affairs portal,
              cutoff calculator, typing test, and photo resizer utilities.
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">2. Information We Collect</h3>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-[#0F172A]">Log Files &amp; Technical Usage Data:</strong> Standard web logs (browser type,
                date/time stamps, referring pages) used solely for platform reliability and aggregated analytics.
              </li>
              <li>
                <strong className="text-[#0F172A]">Cookies &amp; Local Storage:</strong> Your mock test scores, bookmarks, and
                flashcard progress are stored locally inside your browser (LocalStorage) so you can revise without mandatory accounts.
              </li>
              <li>
                <strong className="text-[#0F172A]">Voluntary Contact Information:</strong> Information you explicitly send via
                email (<span className="font-mono text-[#0F172A]">flust786@gmail.com</span>) or phone (<span className="font-mono text-[#0F172A]">+91 6006580370</span>).
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">
              3. Google AdSense &amp; Third-Party Advertising
            </h3>
            <p>
              Google is a third-party advertising vendor on our site and uses cookies (including the DoubleClick DART cookie) to
              serve ads based on visits to this and other websites. Users can opt out of personalized advertising at{' '}
              <a
                href="https://adssettings.google.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-link font-semibold inline-flex items-center gap-1"
              >
                Google Ad Settings <ExternalLink className="w-3 h-3" />
              </a>{' '}
              or via{' '}
              <a
                href="https://www.aboutads.info/choices/"
                target="_blank"
                rel="noopener noreferrer"
                className="ui-link font-semibold inline-flex items-center gap-1"
              >
                AboutAds Choices <ExternalLink className="w-3 h-3" />
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">4. GDPR, CCPA &amp; Do Not Sell</h3>
            <div className="p-3.5 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] text-xs font-semibold">
              FlashMind ExamPrep does NOT sell, rent, or trade your personal information to third parties.
            </div>
          </section>

          <section className="space-y-3 pt-3 border-t border-[#E2E8F0]">
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A]">5. Contact Information</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="mailto:flust786@gmail.com"
                className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1D4ED8] flex items-center gap-3 no-underline transition"
              >
                <Mail className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#64748B]">Privacy &amp; Legal Email</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F172A] font-mono">flust786@gmail.com</div>
                </div>
              </a>

              <a
                href="tel:+916006580370"
                className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1D4ED8] flex items-center gap-3 no-underline transition"
              >
                <Phone className="w-4 h-4 text-[#15803D] shrink-0" />
                <div>
                  <div className="text-[11px] text-[#64748B]">Contact Helpline</div>
                  <div className="text-xs sm:text-sm font-bold text-[#0F172A] font-mono">+91 6006580370</div>
                </div>
              </a>
            </div>
            <div className="text-xs text-[#64748B] flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-[#1D4ED8] shrink-0" />
              <span>https://jkssb-mcq-quiz.ai.studio/ · FlashMind ExamPrep</span>
            </div>
          </section>
        </div>

        <div className="px-5 sm:px-7 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between shrink-0">
          <span className="text-xs text-[#64748B]">© 2026 FlashMind ExamPrep</span>
          <button type="button" onClick={onClose} className="btn-primary text-xs">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
