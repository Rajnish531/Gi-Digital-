import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { LeadCaptureForm } from './LeadCaptureForm.tsx';

interface EnquiryModalProps {
  open: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function EnquiryModal({
  open,
  onClose,
  defaultService = 'SEO Services',
}: EnquiryModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      prevFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#242326]/65 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Quick Enquiry"
    >
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#FAF6F0] border border-[#C79A62]/60 rounded-sm shadow-2xl animate-gi-enter">
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 sm:px-5 py-3 bg-[#FAF6F0]/95 backdrop-blur-xs border-b border-[#E4DAC9]">
          <span className="text-xs font-semibold tracking-wider text-[#681F43]">
            GI DIGITAL · Quick Enquiry
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry popup"
            className="inline-flex items-center justify-center w-8 h-8 rounded-sm bg-white border border-[#D8CCB8] text-[#242326] hover:bg-[#F3EBDD] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-3 sm:p-5">
          <LeadCaptureForm
            defaultService={defaultService}
            leadSource="enquiry_popup"
            heading="Request a Free Consultation"
            subheading="Tell us about your business goals. Saved securely to our CRM — no automated spam."
            submitLabel="Submit Quick Enquiry"
          />
        </div>
      </div>
    </div>
  );
}
