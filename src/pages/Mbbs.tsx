import { useEffect, useState, useRef, type ComponentType, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import {
  Globe,
  School,
  GraduationCap,
  Trophy,
  BookOpen,
  Laptop,
  FileCheck,
  Stethoscope,
  Users,
  BarChart3,
  ArrowRight
} from 'lucide-react';

// Asset imports
import mbbsDoctor from '@/assets/mbbs-doctor.png';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import australiaImg from '@/assets/countries/australia.jpg';
import vietnamImg from '@/assets/countries/vietnam.png';
import georgiaMbbsImg from '@/assets/countries/georgia-mbbs.png';
import russiaMbbsImg from '@/assets/countries/russia-mbbs.png';
import uzbekistanMbbsImg from '@/assets/countries/uzbekistan-mbbs.png';
import nepalMbbsImg from '@/assets/countries/nepal-mbbs.png';
import europeImg from '@/assets/countries/europe.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import germanyImg from '@/assets/countries/germany.jpg';
import heroStudent from '@/assets/hero-student.png';
import mbbsWhoWeAreImg from '@/assets/mbbs-who-we-are.png';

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
  { icon: Laptop, value: 1700, suffix: '+', label: 'MBBS Students Enrolled' },
  { icon: GraduationCap, value: 98, suffix: '%', label: 'Admission Success Ratio' },
  { icon: Trophy, value: 98, suffix: '%', label: 'Visa Success Ratio' },
];

const highlights = [
  {
    icon: Globe,
    title: 'Country guidance',
    description:
      'Compare MBBS pathways across recognised universities and choose a destination that fits your goals and budget.',
  },
  {
    icon: FileCheck,
    title: 'Admissions & documentation',
    description:
      'Support with application forms, academic records, eligibility checks, and timelines so nothing is missed.',
  },
  {
    icon: GraduationCap,
    title: 'Visa & pre-departure',
    description:
      'Guidance on visa requirements, interviews where applicable, and preparation before you travel for your degree.',
  },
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
      className={`font-serif text-3xl md:text-4xl lg:text-[2.75rem] font-bold tabular-nums text-primary-foreground tracking-tight leading-none ${className ?? ''}`}
    >
      {isDecimal ? count.toFixed(2) : count.toLocaleString()}
      {suffix}
    </div>
  );
}

function MbbsLeadSection() {
  return (
    <>
      <section className="bg-background pt-8 pb-0 md:pt-12 md:pb-0 overflow-hidden">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="pb-10 lg:pb-16">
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

            <div className="relative flex justify-center lg:justify-end lg:self-end">
              <div className="relative w-full max-w-md lg:max-w-lg lg:-mb-1">
                <img
                  src={mbbsDoctor}
                  alt="Medical professional in a white coat with stethoscope"
                  className="relative z-10 h-auto w-full max-h-[min(85vh,640px)] object-contain object-bottom drop-shadow-xl block lg:-mb-2"
                  width={640}
                  height={800}
                />
                <div className="absolute left-0 top-[18%] z-20 max-w-[200px] rounded-2xl border border-border/60 bg-white p-4 shadow-lg hidden sm:block">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-orange-500 mb-1">Since 2019</p>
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
    </>
  );
}

function MbbsWhoWeAreSection() {
  return (
    <section className="section-padding bg-background border-t border-border/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="font-sans order-2 lg:order-1">
            <p className="text-sm md:text-base font-semibold tracking-wide mb-3 text-gold">
              Who we are . . .
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.25rem] font-bold text-foreground leading-tight mb-6">
              Pioneer of MBBS Study Abroad Consultancy in{' '}
              <span className="inline-block border-b-[5px] border-gold pb-0.5">
                Vapi
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Are you looking to study medicine from abroad but unsure about the right country and right university?
                You&apos;ve landed at the right destination! Let our experienced consultancy guide you in fulfilling your
                dream of becoming a successful doctor.
              </p>
              <p>
                We are a group of Swara Overseas Education &amp; Immigration Services Pvt. Ltd. with a team of experienced
                professionals specialising in MBBS study abroad counselling. Since 2019, we have been helping students
                choose the right country and medical university based on their academic background and budget.
              </p>
              <p>
                Our MBBS abroad consultancy is highly sought after in many cities across Vapi. We have developed a
                structured system that not only assists students in securing admission to medical universities abroad but
                also takes care of all necessary formalities.
              </p>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 h-[300px] sm:h-[360px] lg:h-[420px] rounded-3xl overflow-hidden border border-border group shadow-lg">
            {/* Main Image */}
            <img
              src={mbbsWhoWeAreImg}
              alt="MBBS Study Abroad"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            
            {/* Overlays */}
            <div className="absolute left-4 top-4 z-20 max-w-[200px] sm:max-w-[240px] rounded-2xl border border-white/10 bg-black/60 p-4 shadow-lg backdrop-blur-md text-white">
              <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-gold">
                Join with leader
              </p>
              <p className="text-xs leading-snug text-white/95">
                Swara Overseas leads with transparent counselling and dependable support at every step.
              </p>
            </div>

            <div className="absolute bottom-4 right-4 z-20 max-w-[200px] sm:max-w-[240px] rounded-2xl border border-white/10 bg-black/60 p-4 shadow-lg backdrop-blur-md text-white">
              <p className="text-[10px] font-bold uppercase tracking-wider mb-1 text-gold">
                Our motto
              </p>
              <p className="text-xs leading-snug text-white/95">
                Swara Overseas follows a strict code of ethics and regulation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type MbbsGalleryDestination = {
  name: string;
  flagCode: string;
  image: string;
};

const galleryDestinations: MbbsGalleryDestination[] = [
  {
    name: 'Russia',
    flagCode: 'ru',
    image: russiaMbbsImg,
  },
  {
    name: 'Georgia',
    flagCode: 'ge',
    image: georgiaMbbsImg,
  },
  {
    name: 'Uzbekistan',
    flagCode: 'uz',
    image: uzbekistanMbbsImg,
  },
  {
    name: 'Kazakhstan',
    flagCode: 'kz',
    image: kazakhstanImg,
  },
  {
    name: 'Kyrgyzstan',
    flagCode: 'kg',
    image: australiaImg,
  },
  {
    name: 'Vietnam',
    flagCode: 'vn',
    image: vietnamImg,
  },
  {
    name: 'Nepal',
    flagCode: 'np',
    image: nepalMbbsImg,
  },
];

function MbbsDestinationGallerySection() {
  return (
    <section className="section-padding bg-background border-t border-border/50">
      <div className="container-custom">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center max-w-4xl mx-auto mb-10 md:mb-14 leading-tight">
          Study MBBS with the best Student Visa Consultant in Vapi
        </h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-7">
          {galleryDestinations.map((d) => (
            <Link
              key={d.name}
              to="/book-counseling"
              className="group block rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:ring-2 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <div className="relative h-48 sm:h-52 md:h-56">
                <img
                  src={d.image}
                  alt={`${d.name} — MBBS destination`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
                <div className="absolute left-1/2 bottom-0 z-10 flex -translate-x-1/2 translate-y-1/2">
                  <span className="flex h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-md ring-1 ring-border">
                    <img
                      src={`https://flagcdn.com/${d.flagCode}.svg`}
                      alt=""
                      width={112}
                      height={84}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </div>
              </div>
              <div className="px-3 pt-10 pb-5 text-center">
                <p className="font-sans text-sm font-semibold text-foreground md:text-base">{d.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

type PromoCard = {
  id: string;
  titleClass: string;
  title: string;
  blurb: string;
  visual: ReactNode;
  readMoreTo: string;
};

function ReadMoreLink({ to }: { to: string }) {
  return (
    <Link
      to={to}
      className="mt-4 inline-flex items-center gap-2 font-sans text-sm font-semibold text-primary"
    >
      Read More
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <ArrowRight className="h-4 w-4" aria-hidden />
      </span>
    </Link>
  );
}

function RussiaVisual() {
  return (
    <div className="relative h-[220px] overflow-hidden bg-neutral-900 sm:h-[240px]">
      <img
        src="https://flagcdn.com/ru.svg"
        alt="Russia flag"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="lazy"
        decoding="async"
      />
      <div
        className="absolute inset-y-0 right-0 flex w-[58%] flex-col justify-center bg-primary px-4 py-5 text-primary-foreground sm:w-[55%] sm:px-5"
        style={{ clipPath: 'polygon(18% 0, 100% 0, 100% 100%, 0% 100%)' }}
      >
        <p className="font-sans text-xs font-medium text-primary-foreground/90 sm:text-sm">Lets study MBBS</p>
        <p className="font-sans text-xl font-bold leading-tight text-gold sm:text-2xl">in RUSSIA</p>
        <ul className="mt-3 space-y-1.5 font-sans text-[10px] leading-snug text-primary-foreground/95 sm:text-xs">
          <li className="flex gap-1.5">
            <span className="text-gold" aria-hidden>
              •
            </span>
            NMC recognised university
          </li>
          <li className="flex gap-1.5">
            <span className="text-gold" aria-hidden>
              •
            </span>
            Easy application
          </li>
          <li className="flex gap-1.5">
            <span className="text-gold" aria-hidden>
              •
            </span>
            Support with enrollment process
          </li>
          <li className="flex gap-1.5">
            <span className="text-gold" aria-hidden>
              •
            </span>
            Assistance after arrival to Russia
          </li>
        </ul>
      </div>
    </div>
  );
}

function UzbekistanVisual() {
  return (
    <div className="relative h-[220px] overflow-hidden bg-white sm:h-[240px]">
      <div
        className="pointer-events-none absolute left-1/2 top-[42%] h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 rounded-full border-[12px] border-red-600 border-b-transparent border-l-transparent sm:h-[210px] sm:w-[210px] sm:border-[14px]"
        style={{ transform: 'translate(-50%, -50%) rotate(-38deg)' }}
        aria-hidden
      />
      <img
        src={heroStudent}
        alt=""
        className="absolute bottom-0 left-1/2 z-[1] h-[min(175px,78%)] w-auto max-w-[88%] -translate-x-1/2 object-contain object-bottom sm:h-[min(195px,80%)]"
        loading="lazy"
        decoding="async"
      />
      <div className="relative z-[2] flex flex-col items-center px-3 pt-5 text-center">
        <p className="font-serif text-lg italic text-foreground sm:text-xl">Study</p>
        <p className="font-sans text-3xl font-bold tracking-tight text-red-600 sm:text-4xl">MBBS</p>
        <p className="mt-0.5 font-sans text-xs text-foreground sm:text-sm">In Top Colleges of</p>
        <p className="font-sans text-lg font-bold text-gold sm:text-xl">UZBEKISTAN</p>
      </div>
    </div>
  );
}

function FlagBannerVisual({ countryCode, fit = 'object-cover' }: { countryCode: string; fit?: string }) {
  return (
    <div className="relative h-[220px] overflow-hidden bg-muted sm:h-[240px]">
      <img
        src={`https://flagcdn.com/${countryCode}.svg`}
        alt=""
        className={`h-full w-full ${fit} object-center`}
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />
    </div>
  );
}

function KazakhstanCollageVisual() {
  const cells = [
    { src: europeImg, key: 'europe' },
    { src: dubaiImg, key: 'dubai' },
    { src: germanyImg, key: 'germany' },
    { src: kazakhstanImg, key: 'kz' },
  ] as const;

  return (
    <div className="grid h-[220px] grid-cols-2 grid-rows-2 overflow-hidden sm:h-[240px]">
      {cells.map((cell, index) => (
        <div key={cell.key} className="relative min-h-0">
          <img
            src={cell.src}
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
          />
          {index === 1 ? (
            <p className="absolute bottom-1 right-1 max-w-[90%] text-right font-sans text-[10px] font-bold uppercase leading-tight text-foreground drop-shadow-md sm:text-xs">
              KAZAKHSTAN
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function KyrgyzstanVisual() {
  return (
    <div className="grid h-[220px] grid-rows-2 overflow-hidden sm:h-[240px]">
      <div className="relative min-h-0">
        <img
          src={dubaiImg}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
          decoding="async"
        />
        <p className="absolute bottom-1 right-2 font-sans text-xs font-bold tracking-wide text-gold drop-shadow sm:text-sm">
          KYRGYZSTAN
        </p>
      </div>
      <div className="relative min-h-0">
        <img
          src={germanyImg}
          alt=""
          className="h-full w-full object-cover object-center"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 flex items-center justify-center bg-black/25 p-2">
          <p className="text-center font-sans text-[9px] font-bold leading-tight text-white ring-2 ring-red-600 ring-offset-1 sm:text-[10px]">
            OSH STATE
            <br />
            MEDICAL UNIVERSITY
          </p>
        </div>
      </div>
    </div>
  );
}

const promoCards: PromoCard[] = [
  {
    id: 'russia',
    titleClass: 'text-foreground',
    title: 'RUSSIA',
    blurb: 'Fees Starts 1L per Semester only',
    visual: <FlagBannerVisual countryCode="ru" fit="object-fill" />,
    readMoreTo: '/mbbs/russia',
  },
  {
    id: 'uzbekistan',
    titleClass: 'text-primary',
    title: 'UZBEKISTAN',
    blurb: 'MBBS with affordable fees',
    visual: <FlagBannerVisual countryCode="uz" fit="object-fill" />,
    readMoreTo: '/mbbs/uzbekistan',
  },
  {
    id: 'kyrgyzstan',
    titleClass: 'text-foreground',
    title: 'KYRGYZSTAN',
    blurb: 'You can join PG after MBBS in US, UK and Germany',
    visual: <FlagBannerVisual countryCode="kg" fit="object-fill" />,
    readMoreTo: '/mbbs/kyrgyzstan',
  },
  {
    id: 'georgia',
    titleClass: 'text-foreground',
    title: 'GEORGIA',
    blurb: 'English-medium MBBS at WHO-listed universities with straightforward admission support.',
    visual: <FlagBannerVisual countryCode="ge" />,
    readMoreTo: '/mbbs/georgia',
  },
  {
    id: 'vietnam',
    titleClass: 'text-foreground',
    title: 'VIETNAM',
    blurb: 'Recognised medical degrees with affordable tuition and growing clinical training options.',
    visual: <FlagBannerVisual countryCode="vn" />,
    readMoreTo: '/mbbs/vietnam',
  },
  {
    id: 'nepal',
    titleClass: 'text-foreground',
    title: 'NEPAL',
    blurb: 'Close to home with NMC-aligned pathways and counselling for university fit and paperwork.',
    visual: <FlagBannerVisual countryCode="np" />,
    readMoreTo: '/mbbs/nepal',
  },
  {
    id: 'kazakhstan',
    titleClass: 'text-foreground',
    title: 'KAZAKHSTAN',
    blurb: 'COURSE DURATION 5+1 YEARS',
    visual: <FlagBannerVisual countryCode="kz" fit="object-fill" />,
    readMoreTo: '/mbbs/kazakhstan',
  },
];

function MbbsDestinationPromoCards() {
  return (
    <section className="border-t border-primary/10 bg-gradient-to-b from-primary/[0.04] to-background py-12 md:py-16">
      <div className="container-custom">
        <div className="grid justify-items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {promoCards.map((card) => (
            <article
              key={card.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-primary/15 bg-card shadow-sm"
            >
              {card.visual}
              <div className="flex flex-1 flex-col bg-gradient-to-b from-primary/[0.03] to-white px-5 py-5">
                <h3 className="font-sans text-lg font-bold tracking-wide text-black sm:text-xl">{card.title}</h3>
                <p className="mt-2 flex-1 font-sans text-sm leading-relaxed text-foreground/80">{card.blurb}</p>
                <ReadMoreLink to={card.readMoreTo} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Mbbs() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <MbbsLeadSection />

        <MbbsDestinationPromoCards />

        <MbbsWhoWeAreSection />

        <MbbsDestinationGallerySection />

        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                How we support MBBS aspirants
              </h2>
              <p className="text-muted-foreground text-lg">
                Whether you are exploring options or ready to apply, our team works with you on profile review,
                university fit, and the paperwork that comes with studying medicine abroad.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {highlights.map((item) => (
                <div key={item.title} className="bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
