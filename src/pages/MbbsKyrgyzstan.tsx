import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import asianMedicalInstituteImg from '@/assets/countries/asian-medical-institute.png';
import oshStateUniversityImg from '@/assets/countries/osh-state-medical-university.png';

const kyrgyzstanUniversities = [
  {
    name: 'Osh State Medical University',
    image: oshStateUniversityImg,
    alt: 'Osh State Medical University campus',
  },
  {
    name: 'Asian Medical Institute',
    image: asianMedicalInstituteImg,
    alt: 'Asian Medical Institute campus',
  },
] as const;

const kyrgyzstanMbbsAdvantages = [
  'Top Government universities in Kyrgyzstan with vast infrastructures and state-of-the-art facilities',
  'Universities with a track record of producing world-class doctors and scientists since 1992',
  'All the universities are recognized by NMC, WHO, FAIMER, USMLE and GMC.',
  'MBBS in Kyrgyzstan taught in Full English medium',
  "1000's of Kyrgyzstan graduate doctors are practicing in India.",
  'Indian friendly country, one of the safest countries to live.',
  'Well-furnished university hostels and many Canteens serve local and Indian food.',
  'European culture & European standard of Education.',
  'Moderate climate all around the year.',
  'Low cost of living.',
] as const;

const kyrgyzstanUniversityNames = [
  'OSH STATE MEDICAL UNIVERSITY',
  'ASIAN MEDICAL INSTITUTE',
  'ISM ( INTERNATIONAL SCHOOL OF MEDICINE )',
  'KYRGYZ STATE MEDICAL UNIVERSITY... and more',
] as const;

function KyrgyzstanMbbsContentSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold uppercase tracking-wide text-[#333333] md:text-4xl">KYRGYZSTAN</h2>
      <p className="mt-4 font-sans text-lg font-bold italic text-foreground md:text-xl">
        Advantages of MBBS in Kyrgyzstan :
      </p>
      <ol className="mt-8 list-decimal space-y-3 pl-6 font-sans text-base leading-relaxed text-[#4a4a4a] marker:font-medium marker:text-[#4a4a4a] md:space-y-3.5">
        {kyrgyzstanMbbsAdvantages.map((line) => (
          <li key={line} className="pl-2">
            {line}
          </li>
        ))}
      </ol>
      <p className="mt-8 font-sans text-base font-bold leading-relaxed text-[#333333] md:text-lg">
        You can do PG after MBBS in the US, UK and Germany
      </p>
      <h3 className="mt-10 font-sans text-base font-normal text-muted-foreground">University Names</h3>
      <div className="mt-4 space-y-2.5 font-sans text-sm leading-relaxed text-[#4a4a4a] sm:text-base">
        {kyrgyzstanUniversityNames.map((name) => (
          <p key={name} className="uppercase tracking-wide">
            {name}
          </p>
        ))}
      </div>
    </section>
  );
}

function KyrgyzstanMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        KYRGYZSTAN
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {kyrgyzstanUniversities.map((uni) => (
          <article key={uni.name} className="flex flex-col">
            <h2 className="mb-3 text-center font-serif text-lg font-bold leading-snug text-foreground md:text-xl">{uni.name}</h2>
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

export default function MbbsKyrgyzstan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <KyrgyzstanMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/kyrgyzstan" />
          </div>
          <KyrgyzstanMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
