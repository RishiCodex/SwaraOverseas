import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import bukharaUniversityImg from '@/assets/countries/bukhara-state-medical-institute.png';
import tashkentUniversityImg from '@/assets/countries/tashkent-medical-academy.png';

const uzbekistanUniversities = [
  {
    name: 'Tashkent Medical Academy (TMA)',
    image: tashkentUniversityImg,
    alt: 'Tashkent Medical Academy campus building',
  },
  {
    name: 'Bukhara State Medical Institute (BSMI)',
    image: bukharaUniversityImg,
    alt: 'Bukhara State Medical Institute main building',
  },
] as const;

const uzbekistanMbbsIntroParagraphs = [
  'If you are looking to study MBBS Abroad then MBBS in Uzbekistan is worth considering.',
  'Uzbekistan is home to some of the top medical universities in Central Asia and offers high-quality education at affordable fees.',
  'Medical Universities in Uzbekistan focus on practical skills and hands-on training, which is essential for aspiring MBBS students.',
  'Also, all the top universities offer MBBS in English language so it is easier for international students to understand the lectures and communicate with their peers.',
  'But the biggest advantage of studying MBBS in Uzbekistan is the affordable fees.',
  'The tuition fees costs, living expenses, and other costs are much lower than in other countries, making it a more affordable and accessible option for students.',
  'With such affordable fees, students can complete their MBBS degree without experiencing a significant financial burden.',
] as const;

function UzbekistanMbbsIntroSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-[#333333] md:text-4xl">Uzbekistan</h2>
      <p className="mt-4 font-sans text-lg font-bold text-foreground md:text-xl">Advantage to study in Uzbekistan</p>
      <div className="mt-8 space-y-6 font-sans text-base leading-relaxed text-[#4a4a4a] md:space-y-7">
        {uzbekistanMbbsIntroParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </section>
  );
}

const uzbekistanPartnerInstitutes = [
  'Tashkent Medical Academy (TMA)',
  'Bukhara State Medical Institute (BSMI)',
  'Andijan State Medical Institute (ASMI)',
  'Fergana State Medical Institute (FSMI)',
  'Samarkand State Medical Institute',
  'Second Tashkent State Medical Institute',
] as const;

function UzbekistanMbbsPartnersSection() {
  return (
    <section className="mt-8 rounded-lg border border-border/40 bg-white px-6 py-10 shadow-sm md:mt-10 md:px-10 md:py-12">
      <p className="font-sans text-base text-[#4a4a4a] md:text-lg">We are working with...</p>
      <ul className="mt-6 list-disc space-y-3 pl-6 font-sans text-base leading-relaxed text-[#4a4a4a] marker:text-black md:space-y-3.5">
        {uzbekistanPartnerInstitutes.map((name) => (
          <li key={name} className="pl-1">
            <strong className="font-bold text-[#4a4a4a]">{name}</strong>
          </li>
        ))}
      </ul>
    </section>
  );
}

function UzbekistanMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        UZBEKISTAN
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {uzbekistanUniversities.map((uni) => (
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

export default function MbbsUzbekistan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <UzbekistanMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/uzbekistan" />
          </div>
          <UzbekistanMbbsIntroSection />
          <UzbekistanMbbsPartnersSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
