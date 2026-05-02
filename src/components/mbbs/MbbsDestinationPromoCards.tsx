import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import europeImg from '@/assets/countries/europe.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import germanyImg from '@/assets/countries/germany.jpg';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import heroStudent from '@/assets/hero-student.png';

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
        src={europeImg}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-left"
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

function FlagBannerVisual({ countryCode }: { countryCode: string }) {
  return (
    <div className="relative h-[220px] overflow-hidden bg-muted sm:h-[240px]">
      <img
        src={`https://flagcdn.com/${countryCode}.svg`}
        alt=""
        className="h-full w-full object-cover object-center"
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

const cards: PromoCard[] = [
  {
    id: 'russia',
    titleClass: 'text-foreground',
    title: 'RUSSIA',
    blurb: 'Fees Starts 1L per Semester only',
    visual: <RussiaVisual />,
    readMoreTo: '/mbbs/russia',
  },
  {
    id: 'uzbekistan',
    titleClass: 'text-primary',
    title: 'UZBEKISTAN',
    blurb: 'MBBS with affordable fees',
    visual: <UzbekistanVisual />,
    readMoreTo: '/mbbs/uzbekistan',
  },
  {
    id: 'kyrgyzstan',
    titleClass: 'text-foreground',
    title: 'KYRGYZSTAN',
    blurb: 'You can join PG after MBBS in US, UK and Germany',
    visual: <KyrgyzstanVisual />,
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
    visual: <KazakhstanCollageVisual />,
    readMoreTo: '/mbbs/kazakhstan',
  },
];

export default function MbbsDestinationPromoCards() {
  return (
    <section className="border-t border-primary/10 bg-gradient-to-b from-primary/[0.04] to-background py-12 md:py-16">
      <div className="container-custom">
        <div className="grid justify-items-stretch gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {cards.map((card) => (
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
