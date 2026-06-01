import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import tribhuvanUniversityImg from '@/assets/countries/tribhuvan-university.jpg';
import kathmanduUniversityImg from '@/assets/countries/kathmandu-university.jpg';

const nepalUniversities = [
  {
    name: 'Institute of Medicine, Tribhuvan University',
    image: tribhuvanUniversityImg,
    imageClass: 'object-cover object-center',
    alt: 'Institute of Medicine Tribhuvan University campus and Kathmandu surroundings',
  },
  {
    name: 'Kathmandu University School of Medical Sciences',
    image: kathmanduUniversityImg,
    imageClass: 'object-cover object-center',
    alt: 'Kathmandu University School of Medical Sciences campus building',
  },
] as const;

const nepalMbbsAdvantageBullets = [
  'PROXIMITY TO INDIA WITH STRAIGHTFORWARD TRAVEL FOR STUDENTS AND FAMILIES.',
  'ESTABLISHED MEDICAL COLLEGES AFFILIATED WITH MAJOR TEACHING HOSPITALS.',
  'ENGLISH-MEDIUM PATHWAYS AND STRUCTURED CLINICAL ROTATIONS AT LISTED INSTITUTIONS.',
  'NO DONATION OR CAPITATION FOR ADMISSION AT PARTNER UNIVERSITIES WE SUPPORT.',
  'END-TO-END SUPPORT FOR APPLICATIONS, DOCUMENTATION, AND PRE-DEPARTURE GUIDANCE.',
  'Students can plan licensing steps and further training aligned with NMC and institutional requirements.',
] as const;

const nepalMbbsUniversityNames = [
  'INSTITUTE OF MEDICINE, TRIBHUVAN UNIVERSITY',
  'KATHMANDU UNIVERSITY SCHOOL OF MEDICAL SCIENCES',
  'B.P. KOIRALA INSTITUTE OF HEALTH SCIENCES',
  'OTHER NMC-ALIGNED MEDICAL COLLEGES IN NEPAL… AND MORE',
] as const;

function NepalMbbsContentSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 text-left shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-black dark:text-white md:text-4xl">Nepal</h2>
      <p className="mt-4 font-sans text-base font-normal text-black dark:text-neutral-200 md:text-lg">
        Advantages of MBBS in NEPAL
      </p>
      <p className="mt-8 font-serif text-base font-semibold uppercase tracking-wide text-black dark:text-neutral-200 md:text-lg">
        COURSE DURATION (INDICATIVE) 5.5–6 YEARS
      </p>
      <h3 className="mt-10 font-sans text-base font-bold uppercase tracking-wide text-black dark:text-white">
        Advantages of MBBS in NEPAL
      </h3>
      <ul className="mt-6 list-none space-y-4 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-5">
        {nepalMbbsAdvantageBullets.map((line) => (
          <li key={line} className={line.startsWith('Students') ? '' : 'uppercase'}>
            {line}
          </li>
        ))}
      </ul>
      <h3 className="mt-12 font-sans text-base font-bold text-black dark:text-white md:text-lg">Name of the Universities</h3>
      <ul className="mt-6 list-none space-y-3 font-sans text-sm leading-relaxed text-black dark:text-neutral-200 md:text-base md:space-y-4">
        {nepalMbbsUniversityNames.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}

function NepalMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        NEPAL
      </h1>
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {nepalUniversities.map((uni) => (
          <article key={uni.name} className="flex min-w-0 flex-col">
            <h2 className="mb-3 text-center font-serif text-base font-bold leading-snug text-foreground md:text-lg">{uni.name}</h2>
            <div className="overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-sm">
              <img
                src={uni.image}
                alt={uni.alt}
                className={`aspect-[4/3] h-auto w-full ${uni.imageClass}`}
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

export default function MbbsNepal() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <NepalMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/nepal" />
          </div>
          <NepalMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
