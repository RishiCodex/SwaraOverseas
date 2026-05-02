import { useEffect, useState, useRef, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import { Globe, School, GraduationCap, Trophy, BookOpen } from 'lucide-react';
import mbbsDoctor from '@/assets/mbbs-doctor.png';
import MbbsWhoWeAreSection from '@/components/mbbs/MbbsWhoWeAreSection';
import MbbsDestinationGallerySection from '@/components/mbbs/MbbsDestinationGallerySection';
import MbbsDestinationPromoCards from '@/components/mbbs/MbbsDestinationPromoCards';

const mbbsDestinationFlags = [
  { code: 'ru', label: 'Russia' },
  { code: 'ge', label: 'Georgia' },
  { code: 'uz', label: 'Uzbekistan' },
  { code: 'kz', label: 'Kazakhstan' },
  { code: 'kg', label: 'Kyrgyzstan' },
  { code: 'vn', label: 'Vietnam' },
  { code: 'np', label: 'Nepal' },
];

type MbbsStat = {
  icon: ComponentType<{ className?: string }>;
  value: number;
  suffix: string;
  label: string;
  isDecimal?: boolean;
};

const mbbsStats: MbbsStat[] = [
  { icon: Globe, value: 7, suffix: '+', label: 'Countries' },
  { icon: School, value: 35, suffix: '+', label: 'Universities' },
  { icon: GraduationCap, value: 100, suffix: '%', label: 'Admission Success Ratio' },
  { icon: Trophy, value: 100, suffix: '%', label: 'Visa Success Ratio' },
];

function MbbsStatCounter({
  end,
  suffix,
  isDecimal,
  className,
}: {
  end: number;
  suffix: string;
  isDecimal?: boolean;
  className?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = end / (duration / 16);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(isDecimal ? parseFloat(start.toFixed(2)) : Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.35 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end, hasAnimated, isDecimal]);

  return (
    <div
      ref={ref}
      className={`font-sans text-2xl md:text-3xl lg:text-4xl font-bold tabular-nums text-primary-foreground ${className ?? ''}`}
    >
      {isDecimal ? count.toFixed(2) : count.toLocaleString()}
      {suffix}
    </div>
  );
}

export default function MbbsLeadSection() {
  return (
    <>
      <section className="bg-background pt-8 pb-14 md:pt-12 md:pb-20 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <p className="text-muted-foreground text-base md:text-lg mb-3 font-sans">
                Discover the possibility . . .
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-[2.65rem] font-bold text-foreground leading-tight mb-5">
                Start your Journey to <span className="text-gold">STUDY MBBS</span> at your dream destination
              </h1>
              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 font-sans max-w-xl">
                We are available to Consult on taking your Medical Education to the next level{' '}
                <span className="font-medium text-foreground">wherever, whenever & however</span> it helps.
              </p>
              <Link
                to="/book-counseling"
                className="inline-flex items-center justify-center rounded-full bg-neutral-800 px-8 py-3.5 text-sm font-semibold uppercase tracking-wide text-white shadow-md transition-colors hover:bg-neutral-900 font-sans"
              >
                Book Free Consultation
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                {mbbsDestinationFlags.map((c) => (
                  <span
                    key={c.code}
                    className="inline-flex h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-border shadow-sm"
                    title={c.label}
                  >
                    <img
                      src={`https://flagcdn.com/${c.code}.svg`}
                      alt={`${c.label} flag`}
                      width={80}
                      height={60}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                ))}
              </div>
            </div>

            <div className="relative flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md lg:max-w-lg">
                <img
                  src={mbbsDoctor}
                  alt="Medical professional in a white coat with stethoscope"
                  className="relative z-10 h-auto w-full max-h-[min(85vh,640px)] object-contain object-bottom drop-shadow-xl"
                  width={640}
                  height={800}
                />
                <div className="absolute left-0 top-[18%] z-20 max-w-[200px] rounded-2xl border border-border/60 bg-white p-4 shadow-lg hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-orange-500 mb-1">Since 2009</p>
                  <p className="text-sm font-semibold text-foreground leading-snug">Most Trustable</p>
                  <p className="text-sm font-bold leading-snug text-gold">
                    Consultancy
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-12 md:py-16 overflow-hidden bg-primary font-sans text-primary-foreground">
        <div className="pointer-events-none absolute inset-0 opacity-10 text-primary-foreground">
          <GraduationCap className="absolute left-[4%] top-6 h-14 w-14 -rotate-12" />
          <BookOpen className="absolute right-[8%] top-10 h-12 w-12 rotate-6" />
          <Globe className="absolute left-[20%] bottom-8 h-16 w-16" />
          <School className="absolute right-[18%] bottom-6 h-14 w-14 -rotate-6" />
          <Trophy className="absolute left-[45%] top-4 h-10 w-10" />
        </div>
        <div className="container-custom relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6 lg:gap-4">
            {mbbsStats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="flex justify-center mb-3">
                  <stat.icon className="h-9 w-9 md:h-10 md:w-10 text-primary-foreground/95 stroke-[1.75]" aria-hidden />
                </div>
                <MbbsStatCounter end={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
                <p className="mt-2 text-xs md:text-sm font-medium text-primary-foreground/70 leading-snug px-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MbbsDestinationPromoCards />

      <MbbsWhoWeAreSection />

      <MbbsDestinationGallerySection />
    </>
  );
}
