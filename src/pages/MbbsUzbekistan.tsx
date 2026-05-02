import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsOurServicesSidebar from '@/components/mbbs/MbbsOurServicesSidebar';
import heroStudent from '@/assets/hero-student.png';

function UzbekistanMbbsHero() {
  return (
    <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-border/80 bg-white shadow-sm sm:min-h-[360px] lg:min-h-[400px]">
      {/* Thin grey ring around the composition */}
      <div
        className="pointer-events-none absolute left-1/2 top-[48%] h-[min(78vw,320px)] w-[min(92%,480px)] max-h-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-muted-foreground/30 sm:h-[300px] sm:w-[300px] md:h-[320px] md:w-[320px] lg:h-[340px] lg:w-[340px]"
        aria-hidden
      />
      {/* Red C-shaped arc */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[min(70vw,260px)] w-[min(70vw,260px)] rounded-full border-[14px] border-red-600 border-b-transparent border-l-transparent sm:h-[260px] sm:w-[260px] sm:border-[16px] md:h-[280px] md:w-[280px]"
        style={{ transform: 'translate(-50%, -44%) rotate(-38deg)' }}
        aria-hidden
      />
      <img
        src={heroStudent}
        alt="Student with books"
        className="absolute bottom-0 left-1/2 z-[1] h-[min(220px,58%)] w-auto max-w-[min(90%,320px)] -translate-x-1/2 object-contain object-bottom sm:h-[min(250px,62%)] md:h-[min(280px,65%)]"
        loading="eager"
        decoding="async"
        width={320}
        height={400}
      />
      <div className="relative z-[2] flex flex-col items-center px-4 pt-6 text-center sm:pt-8 md:pt-10">
        <p className="font-serif text-xl italic text-foreground sm:text-2xl md:text-3xl">Study</p>
        <p className="font-sans text-4xl font-bold leading-none tracking-tight text-red-600 sm:text-5xl md:text-6xl lg:text-7xl">MBBS</p>
        <p className="mt-1 font-sans text-sm text-foreground sm:text-base">In Top Colleges of</p>
        <p className="mt-0.5 font-sans text-2xl font-bold tracking-tight text-gold sm:text-3xl md:text-4xl">UZBEKISTAN</p>
      </div>
    </div>
  );
}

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

export default function MbbsUzbekistan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pb-16 pt-8 md:pb-24 md:pt-12">
        <div className="container-custom">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <div className="min-w-0 w-full bg-background">
              <h1 className="mb-8 text-center font-serif text-3xl font-bold uppercase tracking-[0.2em] text-black dark:text-white md:mb-10 md:text-4xl lg:text-5xl">
                UZBEKISTAN
              </h1>
              <UzbekistanMbbsHero />
            </div>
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
