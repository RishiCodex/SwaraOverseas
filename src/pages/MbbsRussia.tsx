import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import kazanUniversityImg from '@/assets/countries/kazan-federal-university.png';
import bashkirUniversityImg from '@/assets/countries/bashkir-state-medical-university.png';
import russiaMbbsBannerImg from '@/assets/countries/russia-mbbs-banner.jpg';

const russiaUniversities = [
  {
    name: 'Kazan Federal University',
    image: kazanUniversityImg,
    alt: 'Kazan Federal University campus',
  },
  {
    name: 'Bashkir State Medical University',
    image: bashkirUniversityImg,
    alt: 'Bashkir State Medical University campus',
  },
] as const;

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
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-12">
        <div>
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
        </div>
        <div>
          <div className="overflow-hidden rounded-2xl border border-border/80 bg-muted/30 shadow-md transition-all duration-300 hover:shadow-lg">
            <img
              src={russiaMbbsBannerImg}
              alt="Advantages of studying MBBS in Russia"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-border/40 pt-10">
        <h3 className="font-sans text-xl font-bold tracking-tight text-[#333333] md:text-2xl">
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
      </div>
    </section>
  );
}

function RussiaMbbsUniversitiesSection() {
  return (
    <div className="min-w-0 w-full bg-background">
      <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
        RUSSIA
      </h1>
      <div className="grid gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-8">
        {russiaUniversities.map((uni) => (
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

export default function MbbsRussia() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <RussiaMbbsUniversitiesSection />
            <MbbsOurServicesSidebar activePath="/mbbs/russia" />
          </div>
          <RussiaMbbsAdvantagesSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
