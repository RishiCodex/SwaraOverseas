import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import rmitUniversityImg from '@/assets/countries/rmit-university-vietnam.jpg';
import buvCampusImg from '@/assets/countries/buv-vietnam-campus.jpg';

const vietnamUniversities = [
  {
    name: 'RMIT University Vietnam',
    image: rmitUniversityImg,
    alt: 'RMIT University Vietnam iconic campus building',
  },
  {
    name: 'British University Vietnam',
    image: buvCampusImg,
    alt: 'British University Vietnam modern campus building',
  },
] as const;

const vietnamMbbsAdvantageBullets = [
  'MEDICAL DEGREES FROM PARTNER INSTITUTIONS ARE GLOBALLY RECOGNISED, INCLUDING PATHWAYS ALIGNED WITH WHO AND NMC GUIDELINES.',
  'ENGLISH-MEDIUM PROGRAMMES AND INTERNATIONAL-FACING CAMPUSES ACROSS MAJOR CITIES.',
  'NO DONATION OR CAPITATION FOR ADMISSION AT LISTED PARTNER UNIVERSITIES.',
  'SUPPORT FOR DOCUMENTATION, VISA GUIDANCE, AND PRE-DEPARTURE BRIEFING.',
  'Students can plan further studies or clinical electives in the US, UK, and other regions with proper licensing steps.',
] as const;

const vietnamMbbsUniversityNames = [
  'RMIT UNIVERSITY VIETNAM',
  'BRITISH UNIVERSITY VIETNAM',
  'KEISER UNIVERSITY VIETNAM',
  'INTERNATIONAL MEDICAL PATHWAYS IN VIETNAM.... and more',
] as const;

function VietnamMbbsContentSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 text-left shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-black dark:text-white md:text-4xl">Vietnam</h2>
      <p className="mt-4 font-sans text-base font-normal text-black dark:text-neutral-200 md:text-lg">
        Advantages of MBBS in VIETNAM
      </p>
      <p className="mt-8 font-serif text-base font-semibold uppercase tracking-wide text-black dark:text-neutral-200 md:text-lg">
        COURSE DURATION (INDICATIVE) 5–6 YEARS
      </p>
      <h3 className="mt-10 font-sans text-base font-bold uppercase tracking-wide text-black dark:text-white">
        Advantages of MBBS in VIETNAM
      </h3>
      <ul className="mt-6 list-none space-y-4 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-5">
        {vietnamMbbsAdvantageBullets.map((line) => (
          <li key={line} className={line.startsWith('Students') ? '' : 'uppercase'}>
            {line}
          </li>
        ))}
      </ul>
      <h3 className="mt-12 font-sans text-base font-bold text-black dark:text-white md:text-lg">Name of the Universities</h3>
      <ul className="mt-6 list-none space-y-3 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-4">
        {vietnamMbbsUniversityNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}

function VietnamMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        VIETNAM
      </h1>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {vietnamUniversities.map((uni) => (
          <article key={uni.name} className="flex min-w-0 flex-col">
            <h2 className="mb-3 text-center font-serif text-base font-bold leading-snug text-foreground md:text-lg">{uni.name}</h2>
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-sm">
              <img
                src={uni.image}
                alt={uni.alt}
                className="aspect-[4/3] h-auto w-full object-cover object-center"
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function MbbsVietnam() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <VietnamMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/vietnam" />
          </div>
          <VietnamMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
