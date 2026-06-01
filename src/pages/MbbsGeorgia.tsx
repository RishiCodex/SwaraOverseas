import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import georgiaEuropeanUniversityImg from '@/assets/countries/georgia-left.png';
import batumiShotaRustaveliImg from '@/assets/countries/batumi-shota-rustaveli-state-university.jpg';

const georgiaUniversities = [
  {
    name: 'European University',
    image: georgiaEuropeanUniversityImg,
    alt: 'European University campus building',
  },
  {
    name: 'Batumi Shota Rustaveli State University',
    image: batumiShotaRustaveliImg,
    alt: 'Batumi Shota Rustaveli State University main building',
  },
] as const;

const georgiaMbbsBenefits: { text: string; bold?: true }[] = [
  { text: 'Degree acknowledged in all European Countries.' },
  { text: 'IELTS/TOEFL not needed at all.' },
  { text: 'English as the Medium of instruction.' },
  { text: 'Very Friendly environment for all students.' },
  { text: 'Georgia features among the top 10 lowest crime rates countries in the world.' },
  { text: 'Free Visa for Schengen Countries.' },
  { text: 'No Donation is required.' },
  { text: 'WHO & NMC approved Medical Universities.' },
  { text: 'Easy availability of Indian cuisine.' },
  { text: 'Easy admission procedure.' },
  { text: 'Separate lodging facilities for girls and boys.', bold: true },
  { text: 'No upper age limit for applicants.' },
  { text: 'Two Sessions start in September and February.' },
  { text: 'Gaps in studies are not an issue.' },
];

const georgiaMbbsUniversityBullets = [
  'AKAKI TSERETELI STATE MEDICAL UNIVERSITY',
  'CAUCASUS MEDICAL UNIVERSITY',
  'EUROPEAN UNIVERSITY',
  'GEOMEDI UNIVERSITY',
  'IVANE JAVAKHISHVILI TBILISI UNIVERSITY',
  'DAVID TVIDLIANI MEDICAL UNIVERSITY',
] as const;

function GeorgiaMbbsContentSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 text-left shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-black dark:text-white md:text-4xl">Georgia</h2>
      <p className="mt-4 font-sans text-base font-normal text-black dark:text-neutral-200 md:text-lg">
        Benefit of studying in Georgia
      </p>
      <ul className="mt-6 list-disc space-y-3 pl-6 font-sans text-base leading-relaxed text-black marker:text-black dark:text-neutral-200 dark:marker:text-neutral-200 md:space-y-3.5">
        {georgiaMbbsBenefits.map((item) => (
          <li key={item.text} className="pl-1">
            {item.bold ? <strong className="font-bold text-black dark:text-white">{item.text}</strong> : item.text}
          </li>
        ))}
      </ul>
      <h3 className="mt-10 font-sans text-base font-normal text-black dark:text-neutral-300">University Names</h3>
      <ul className="mt-4 list-disc space-y-3 pl-6 font-sans text-base leading-relaxed text-black marker:text-black dark:text-neutral-200 md:space-y-3">
        {georgiaMbbsUniversityBullets.map((name) => (
          <li key={name} className="pl-1 font-bold uppercase tracking-wide">
            {name}
          </li>
        ))}
      </ul>
      <p className="mt-8 font-sans text-base font-normal uppercase leading-relaxed tracking-wide text-black dark:text-neutral-200">
        BATUMI SHOTA RUSTAVELI STATE UNIVERSITY AND MANY MORE
      </p>
    </section>
  );
}

function GeorgiaMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        GEORGIA
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {georgiaUniversities.map((uni) => (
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

export default function MbbsGeorgia() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <GeorgiaMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/georgia" />
          </div>
          <GeorgiaMbbsContentSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
