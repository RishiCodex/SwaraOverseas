import { Phone } from 'lucide-react';

export default function FloatingContactButtons() {
  return (
    <div className="fixed left-3 md:left-5 bottom-8 md:bottom-12 z-50 flex flex-col gap-6">
      <a
        href="/book-counseling"
        aria-label="Book free consultation"
        className="group flex items-center"
      >
        <span className="relative h-14 w-14 rounded-full bg-[#1F4AA8] text-white shadow-lg flex items-center justify-center border-2 border-white/70 overflow-visible">
          <span className="phone-ring-wave" />
          <span className="phone-ring-wave phone-ring-wave-delay" />
          <Phone className="h-6 w-6 phone-ring-icon" />
        </span>
      </a>
    </div>
  );
}
