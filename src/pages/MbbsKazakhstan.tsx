import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import asfendiyarovUniversityImg from '@/assets/countries/asfendiyarov-kazakh-national-medical-university.png';
import astanaUniversityImg from '@/assets/countries/astana-medical-university.png';

const kazakhstanUniversities = [
  {
    name: 'Asfendiyarov Kazakh National Medical University',
    image: asfendiyarovUniversityImg,
    alt: 'Asfendiyarov Kazakh National Medical University campus',
  },
  {
    name: 'Astana Medical University',
    image: astanaUniversityImg,
    alt: 'Astana Medical University building',
  },
] as const;

const kazakhstanMbbsAdvantageBullets = [
  'MOST OF THE UNIVERSITIES ARE RECOGNIZED BY WHO, USMLE, IMED, GMC, AND NMC.',
  'NO DONATIONS ARE REQUIRED TO GET ADMISSION.',
  'NO ENTRANCE EXAMS ARE TAKEN BY MEDICAL UNIVERSITIES.',
  'ALMOST ALL THE UNIVERSITIES AND MEDICAL COLLEGES ARE PROVIDING EXCELLENT HOSTEL AND MESS FACILITIES.',
  'Students can do PG after MBBS in the US, UK and Germany',
] as const;

const kazakhstanMbbsUniversityNames = [
  'ASTANA MEDICAL UNIVERSITY',
  'KAZAKH NATIONAL MEDICAL UNIVERSITY',
  'AL-FARABI KAZAKH NATIONAL MEDICAL UNIVERSITY',
  'SOUTH KAZAKHSTAN MEDICAL UNIVERSITY.... and more',
] as const;

function KazakhstanMbbsContentSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 text-left shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-black dark:text-white md:text-4xl">Kazakhstan</h2>
      <p className="mt-4 font-sans text-base font-normal text-black dark:text-neutral-200 md:text-lg">
        Advantages of MBBS in KAZAKHSTAN
      </p>
      <p className="mt-8 font-serif text-base font-semibold uppercase tracking-wide text-black dark:text-neutral-200 md:text-lg">
        COURSE DURATION 5+1 YEARS
      </p>
      <h3 className="mt-10 font-sans text-base font-bold uppercase tracking-wide text-black dark:text-white">
        Advantages of MBBS in KAZAKHSTAN
      </h3>
      <ul className="mt-6 list-none space-y-4 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-5">
        {kazakhstanMbbsAdvantageBullets.map((line) => (
          <li key={line} className={line.startsWith('Students') ? '' : 'uppercase'}>
            {line}
          </li>
        ))}
      </ul>
      <h3 className="mt-12 font-sans text-base font-bold text-black dark:text-white md:text-lg">Name of the Universities</h3>
      <ul className="mt-6 list-none space-y-3 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-4">
        {kazakhstanMbbsUniversityNames.map((name) => (
          <li key={name}>
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

function KazakhstanMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        KAZAKHSTAN
      </h1>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {kazakhstanUniversities.map((uni) => (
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

export default function MbbsKazakhstan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <KazakhstanMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/kazakhstan" />
          </div>
          <KazakhstanMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
