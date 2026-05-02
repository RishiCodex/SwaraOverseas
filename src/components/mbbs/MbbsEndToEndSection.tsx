import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  Briefcase,
  Globe2,
  ClipboardCheck,
  Landmark,
  FileBadge,
  Plane,
  Banknote,
  Hotel,
  UtensilsCrossed,
  MapPinned,
  Building2,
  HeartHandshake,
  Send,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type ServiceItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const services: ServiceItem[] = [
  {
    icon: Briefcase,
    title: 'Career Counselling',
    description:
      'Get expert guidance to choose the right path for your MBBS journey abroad, tailored to your goals and aspirations.',
  },
  {
    icon: Globe2,
    title: 'Country & University Selection',
    description:
      'We help you find the best country and university for your MBBS studies, ensuring quality education and global recognition.',
  },
  {
    icon: ClipboardCheck,
    title: 'Admission Assistance',
    description:
      'Our team simplifies the admission process, from application submission to securing your seat in top medical universities.',
  },
  {
    icon: Landmark,
    title: 'Education Loan',
    description:
      'Get assistance in obtaining education loans with hassle-free processing to fund your MBBS studies abroad.',
  },
  {
    icon: FileBadge,
    title: 'Visa Guidance',
    description:
      'We provide step-by-step visa support to ensure a smooth and successful visa approval process.',
  },
  {
    icon: Plane,
    title: 'Air Ticket & Insurance',
    description:
      'Get the best deals on flight tickets and comprehensive travel insurance for a worry-free journey.',
  },
  {
    icon: Banknote,
    title: 'Forex Services',
    description:
      'Avail secure and cost-effective foreign exchange services to manage your finances abroad.',
  },
  {
    icon: Hotel,
    title: 'Hostel Facility',
    description:
      'We assist in arranging comfortable and safe hostel accommodations near your university.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Indian Food',
    description:
      'Enjoy delicious and hygienic Indian meals, ensuring a homely experience while studying abroad.',
  },
  {
    icon: MapPinned,
    title: 'After Arrival Process',
    description:
      'Complete assistance with airport pickup, university registration, and settling into your new environment.',
  },
  {
    icon: Building2,
    title: 'Local Office in University',
    description:
      'Our local representatives at universities provide on-ground support for any concerns during your studies.',
  },
  {
    icon: HeartHandshake,
    title: 'Help Parents to Visit University',
    description:
      "We facilitate travel, accommodation, and campus visits for parents who wish to see their child's university.",
  },
];

export default function MbbsEndToEndSection() {
  return (
    <section className="section-padding bg-sky-50 border-t border-sky-100">
      <div className="container-custom">
        <div className="mx-auto mb-12 max-w-3xl text-center md:mb-14">
          <h2 className="mb-4 font-serif text-3xl font-bold text-[#001a41] md:text-4xl">
            End-to-End Assistance for Aspiring Medical Students
          </h2>
          <p className="font-sans text-base font-medium text-[#5e6d82] md:text-lg">
            Highly trusted &amp; preferred as the best MBBS Visa Consultants in Vapi
          </p>
        </div>

        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:gap-7 lg:grid-cols-3">
          {services.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#e0e6ed] bg-white p-7 text-left shadow-sm transition-shadow duration-200 hover:shadow-md md:p-8"
            >
              <div className="flex flex-col items-start">
                <span className="mb-5 flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#eef2f8] text-[#002060] shadow-sm">
                  <item.icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className="mb-3 font-serif text-lg font-bold leading-snug text-[#001a41] md:text-[1.0625rem]">
                  {item.title}
                </h3>
                <p className="font-sans text-sm leading-[1.6] text-[#5e6d82] md:text-[0.9375rem]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button variant="gold" size="lg" className="gap-2 rounded-full px-8" asChild>
            <Link to="/services">
              <Send className="h-4 w-4" aria-hidden />
              Study Abroad Services
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
