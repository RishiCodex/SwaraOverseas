import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import dubaiImg from '@/assets/countries/dubai.jpg';

function KyrgyzstanMbbsHero() {
  return (
    <div className="relative min-h-[220px] overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-sm sm:min-h-[280px] md:min-h-[320px] lg:min-h-[360px]">
      <img
        src={dubaiImg}
        alt="University campus building"
        className="h-full min-h-[220px] w-full object-cover sm:min-h-[280px] md:min-h-[320px]"
        loading="eager"
        decoding="async"
      />
      <p className="absolute bottom-2 right-3 font-sans text-xl font-bold uppercase tracking-wide text-gold drop-shadow-md sm:bottom-3 sm:right-4 sm:text-2xl md:text-3xl lg:text-4xl">
        KYRGYZSTAN
      </p>
    </div>
  );
}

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

export default function MbbsKyrgyzstan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <div className="min-w-0 w-full bg-background">
              <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
                KYRGYZSTAN
              </h1>
              <KyrgyzstanMbbsHero />
            </div>
            <MbbsOurServicesSidebar activePath="/mbbs/kyrgyzstan" />
          </div>
          <KyrgyzstanMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
