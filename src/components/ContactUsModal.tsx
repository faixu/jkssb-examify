import React, { useState } from 'react';
import {
  X,
  Mail,
  Phone,
  Clock,
  ShieldCheck,
  Send,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

interface ContactUsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactUsModal: React.FC<ContactUsModalProps> = ({ isOpen, onClose }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [humanVerified, setHumanVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg('Please fill out all required fields before submitting.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }

    if (!humanVerified) {
      setErrorMsg('Please check the human verification box before submitting.');
      return;
    }

    const mailtoSubject = encodeURIComponent(`[FlashMind Contact] ${subject.trim()} - from ${fullName.trim()}`);
    const mailtoBody = encodeURIComponent(
      `Name: ${fullName.trim()}\nEmail: ${email.trim()}\nSubject: ${subject.trim()}\n\nMessage:\n${message.trim()}`
    );

    const mailtoLink = document.createElement('a');
    mailtoLink.href = `mailto:flust786@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
    mailtoLink.click();

    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setSubject('General Inquiry');
    setMessage('');
    setHumanVerified(false);
    setErrorMsg(null);
    setSubmitted(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0F172A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-us-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FFFFFF] border border-[#E2E8F0] rounded-2xl shadow-xl overflow-hidden text-[#475569]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-4 sm:px-7 border-b border-[#E2E8F0] bg-[#F8FAFC] shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
              <MessageSquare className="w-5 h-5" />
            </div>
            <div>
              <h2 id="contact-us-title" className="text-base sm:text-lg font-bold text-[#0F172A] m-0">
                Contact Us &amp; Support Desk
              </h2>
              <p className="text-xs text-[#15803D] font-medium flex items-center gap-1 m-0">
                <ShieldCheck className="w-3.5 h-3.5" /> Typical response within 24–48 hours
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg bg-[#FFFFFF] border border-[#E2E8F0] hover:bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] transition cursor-pointer"
            aria-label="Close Contact Us"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 sm:p-7 overflow-y-auto space-y-6 text-sm leading-relaxed">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href="mailto:flust786@gmail.com"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1D4ED8] no-underline transition space-y-1"
            >
              <Mail className="w-4 h-4 text-[#1D4ED8]" />
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Email</div>
              <div className="text-xs sm:text-sm font-bold text-[#0F172A] break-all">flust786@gmail.com</div>
            </a>

            <a
              href="tel:+916006580370"
              className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#1D4ED8] no-underline transition space-y-1"
            >
              <Phone className="w-4 h-4 text-[#15803D]" />
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Phone</div>
              <div className="text-xs sm:text-sm font-bold text-[#0F172A]">+91 6006580370</div>
            </a>

            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1">
              <Clock className="w-4 h-4 text-[#B45309]" />
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">Hours (IST)</div>
              <div className="text-xs sm:text-sm font-bold text-[#0F172A]">Mon–Sat, 9 AM–6 PM</div>
            </div>
          </div>

          <section className="p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
            <h3 className="text-base font-bold text-[#0F172A] mb-3">Send a Direct Message</h3>

            {submitted ? (
              <div className="p-6 rounded-xl bg-[#F0FDF4] border border-[#BBF7D0] text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-[#15803D] mx-auto" />
                <h4 className="text-base font-bold text-[#0F172A] m-0">Thank You for Reaching Out</h4>
                <p className="text-xs sm:text-sm text-[#475569] max-w-md mx-auto m-0">
                  Your message has been prepared for <strong className="text-[#0F172A]">flust786@gmail.com</strong>.
                </p>
                <button type="button" onClick={handleReset} className="btn-ghost text-xs">
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                {errorMsg && (
                  <div className="p-3 rounded-lg bg-[#FEF2F2] border border-[#FECACA] text-[#B91C1C] text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="contact-full-name" className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Full Name *
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Enter your full name"
                      className="ui-input"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#0F172A] mb-1">
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="ui-input"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Subject *
                  </label>
                  <select
                    id="contact-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="ui-select"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Study Material / Question Feedback">Study Material / Question Feedback</option>
                    <option value="Technical Support / Bug Report">Technical Support / Bug Report</option>
                    <option value="Copyright / DMCA Notice">Copyright / DMCA Notice</option>
                    <option value="Advertising & Partnerships">Advertising &amp; Partnerships</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#0F172A] mb-1">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Report a syllabus update, MCQ correction, or technical issue..."
                    className="ui-input resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <label className="flex items-start sm:items-center gap-2 cursor-pointer text-xs text-[#475569]">
                    <input
                      type="checkbox"
                      checked={humanVerified}
                      onChange={(e) => setHumanVerified(e.target.checked)}
                      className="mt-0.5 sm:mt-0 accent-[#1D4ED8]"
                    />
                    <span>I confirm this is a genuine inquiry.</span>
                  </label>

                  <button type="submit" className="btn-primary text-xs shrink-0">
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>

        <div className="px-5 py-3.5 sm:px-7 border-t border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-between">
          <span className="text-xs text-[#64748B]">Emails are never sold or shared with third parties.</span>
          <button type="button" onClick={onClose} className="btn-ghost text-xs py-1.5 px-3">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
