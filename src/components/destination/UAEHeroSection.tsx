import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Globe, Plane } from 'lucide-react';
import { Button } from '@/components/ui/button';

/** UAE emirates shown in hero search (order matches site reference) */
const uaeEmirates = [
  'Dubai',
  'Sharjah',
  'Abu Dhabi',
  'Ras Al Khaimah',
  'Ajman',
];

const uaeSectionIds: Record<string, string> = {
  Dubai: 'uae-dubai',
  Sharjah: 'uae-sharjah',
  'Abu Dhabi': 'uae-abu-dhabi',
  'Ras Al Khaimah': 'uae-ras-al-khaimah',
  Ajman: 'uae-ajman',
};

type UAEHeroSectionProps = {
  description: string;
};

export default function UAEHeroSection({ description }: UAEHeroSectionProps) {
  const [selected, setSelected] = useState('');

  const scrollToSelectedSection = (emirate: string) => {
    const sectionId = uaeSectionIds[emirate];
    if (!sectionId) return;
    const el = document.getElementById(sectionId);
    if (el) {
      const offset = 100;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.history.replaceState(null, '', `#${sectionId}`);
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleSearch = () => {
    if (!selected) return;
    scrollToSelectedSection(selected);
  };

  return (
    <section className="relative overflow-hidden bg-hero-gradient pt-20 pb-28 md:pt-24 md:pb-32">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[140%] rounded-[50%] bg-background" />
        <Globe className="absolute top-20 right-[20%] h-64 w-64 text-white/10" aria-hidden />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <p className="text-sm text-white/80 mb-4">
              Home <span className="mx-2">•</span> Study Destinations
            </p>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Study in UAE</h1>
            <p className="text-white/85 text-lg mb-8 max-w-xl">{description}</p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/book-counseling">Get Free Expert Assistance</Link>
            </Button>
          </div>

          <div className="relative hidden min-h-[260px] items-center justify-center md:flex">
            <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/30" />
            <div className="absolute h-52 w-52 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
            <div className="absolute left-16 top-8 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
              <img
                src="https://flagcdn.com/sg.svg"
                alt="Singapore flag"
                className="h-full w-full rounded-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute right-10 top-14 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
              <img
                src="https://flagcdn.com/ae.svg"
                alt="UAE flag"
                className="h-full w-full rounded-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute bottom-10 right-16 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
              <img
                src="https://flagcdn.com/my.svg"
                alt="Malaysia flag"
                className="h-full w-full rounded-full object-cover"
                loading="lazy"
              />
            </div>
            <Plane className="absolute bottom-8 left-20 h-5 w-5 text-white/80 rotate-[-20deg]" aria-hidden />
          </div>
        </div>

        <div className="relative z-20 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/25 bg-white/10 p-5 shadow-xl backdrop-blur-md md:p-6">
          <h3 className="mb-5 text-center font-serif text-2xl font-bold text-white">
            Search your Study Destination
          </h3>
          <div className="flex flex-col gap-3 sm:flex-row">
            <select
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
              aria-label="Select country"
              className="h-12 w-full rounded-md border border-white/30 bg-white px-3 text-foreground focus:outline-none focus:ring-2 focus:ring-white/40 sm:flex-1"
            >
              <option value="" className="bg-white text-foreground">
                Select Country
              </option>
              {uaeEmirates.map((place) => (
                <option key={place} value={place} className="bg-white text-foreground">
                  {place}
                </option>
              ))}
            </select>
            <Button
              type="button"
              onClick={handleSearch}
              className="h-12 px-8 bg-white text-primary hover:bg-white/90"
              disabled={!selected}
            >
              Search
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
