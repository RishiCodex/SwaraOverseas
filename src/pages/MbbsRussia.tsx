import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import russiaHeroImg from '@/assets/countries/russia-mbbs.png';

const russiaMbbsAdvantages = [
  'Russian Universities are Government Universities with vast Infrastructure with all modern Medical facilities.',
  'Russian Medical study is considered one of the best medical study in the world.',
  'Russia has good full English Medium MBBS universities with good world ranking',
  'Low fee as compared to other European countries',
  'Every University has its well-furnished and fully secured hostel facility available',
  'MBBS universities in Russia are WHO, NMC, and USMLE recognized.',
  'Oldest MBBS study destination for Indians since 1992',
  'Every University has its hospital with many patients for good practice experience.',
  'No donation',
  'No Corruption in the universities',
  'No Entrance Exams',
  'Low cost of living as compared to other countries',
  'One of the safest country for Indian students',
  'No Racism',
  'Russians love and respect Indians.',
  'MBBS students can do their apprenticeships in the USA, UK, and Europe.',
  'Professors and faculty members are the Ph.D. holders.',
  'Original Cadaver provided in the anatomy class.',
] as const;

const russiaMbbsAdvantagesMore = [
  'Only 12 students in a group so best teacher: students ratio.',
  'Many universities conduct FMGE coaching classes for Indian students.',
  'Easy visa process and less documentation.',
  'Fees can be paid directly to the university and that too in installments',
  'More than 10,000 doctors in India are Russian MBBS graduate',
] as const;

const russiaMbbsUniversities = [
  'KABARDINO BALKARIAN STATE MEDICAL UNIVERSITY',
  'NORTH OSSETIAN STATE MEDICAL ACADEMY',
  'CHECHEN STATE MEDICAL UNIVERSITY',
  'PACIFIC STATE MEDICAL UNIVERSITY',
  'KAZAN FEDERAL UNIVERSITY',
  'FAR EASTERN FEDERAL UNIVERSITY',
  'IMMANUEL KANT BALTIC FEDERAL UNIVERSITY',
  'BASHKIR STATE MEDICAL UNIVERSITY',
  'CHUVASH STATE MEDICAL UNIVERSITY',
  'CRIMEAN FEDERAL MEDICAL UNIVERSITY',
  'ULYANOVSK STATE MEDICAL UNIVERSITY',
  'MORDOVIAN STATE MEDICAL UNIVERSITY',
  'KUBAN STATE MEDICAL UNIVERSITY',
  'KURSK STATE MEDICAL UNIVERSITY',
  'TVER STATE MEDICAL UNIVERSITY',
  'INGUSH STATE MEDICAL UNIVERSITY',
] as const;

function RussiaMbbsAdvantagesSection() {
  return (
    <section className="mt-12 rounded-lg border border-border/40 bg-white px-6 py-10 shadow-sm md:mt-16 md:px-10 md:py-12">
      <h2 className="font-sans text-3xl font-bold tracking-tight text-[#333333] md:text-4xl">Russia</h2>
      <p className="mt-3 font-sans text-lg italic text-[#5b84b1] md:text-xl">Advantages of studying MBBS in Russia</p>
      <ul className="mt-8 list-disc space-y-3 pl-5 font-sans text-base leading-relaxed text-[#4a4a4a] marker:text-black md:space-y-3.5">
        {russiaMbbsAdvantages.map((line) => (
          <li key={line} className="pl-1">
            {line}
          </li>
        ))}
      </ul>
      <ul className="mt-6 list-disc space-y-3 pl-5 font-sans text-base leading-relaxed text-[#4a4a4a] marker:text-black md:space-y-3.5">
        {russiaMbbsAdvantagesMore.map((line) => (
          <li key={line} className="pl-1">
            {line}
          </li>
        ))}
      </ul>
      <h3 className="mt-12 font-sans text-xl font-bold tracking-tight text-[#333333] md:text-2xl">
        Top MBBS Universities in Russia
      </h3>
      <div className="mt-6 space-y-2.5 font-sans text-base leading-relaxed text-[#4a4a4a]">
        {russiaMbbsUniversities.map((name) => (
          <p key={name}>{name}</p>
        ))}
      </div>
      <p className="mt-10 text-center font-sans text-base font-semibold uppercase tracking-wide text-primary">
        MANY MORE
      </p>
    </section>
  );
}

function RussiaMbbsHero() {
  return (
    <div className="relative min-h-[280px] overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-sm sm:min-h-[320px] lg:min-h-[360px]">
      <img
        src={russiaHeroImg}
        alt="Historic architecture in Russia"
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        decoding="async"
      />
      {/* Diagonal white accent along image / panel edge */}
      <svg
        className="pointer-events-none absolute inset-0 z-[1] h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden
      >
        <line x1="52" y1="0" x2="42" y2="100" stroke="white" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
      </svg>
      <div
        className="absolute inset-y-0 right-0 z-[2] flex w-[58%] flex-col justify-center bg-primary px-5 py-8 text-primary-foreground sm:w-[54%] sm:px-8 lg:px-10"
        style={{ clipPath: 'polygon(14% 0, 100% 0, 100% 100%, 0% 100%)' }}
      >
        <div className="mb-4 inline-flex w-fit rounded-md bg-black px-3 py-2">
          <span className="font-sans text-xs font-semibold tracking-wide text-white sm:text-sm">Lets study MBBS</span>
        </div>
        <p className="font-sans text-2xl font-bold italic leading-tight sm:text-3xl lg:text-4xl">
          <span className="text-primary-foreground">in </span>
          <span className="text-gold not-italic">RUSSIA</span>
        </p>
        <ul className="mt-5 space-y-2 font-sans text-xs leading-relaxed text-primary-foreground sm:text-sm">
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden />
            NMC recognised university
          </li>
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden />
            Easy application
          </li>
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden />
            Support with enrollment process
          </li>
          <li className="flex gap-2.5">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-white" aria-hidden />
            Assistance after arrival to Russia
          </li>
        </ul>
      </div>
    </div>
  );
}

export default function MbbsRussia() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <div className="min-w-0 w-full bg-background">
              <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
                RUSSIA
              </h1>
              <RussiaMbbsHero />
            </div>
            <MbbsOurServicesSidebar activePath="/mbbs/russia" />
          </div>
          <RussiaMbbsAdvantagesSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
