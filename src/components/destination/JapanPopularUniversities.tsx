import iclaKofuLogo from '@/assets/universities/icla-kofu.png';
import universityOfIdahoLogo from '@/assets/universities/university-of-idaho.png';
import tokyoInternationalUniversityLogo from '@/assets/universities/tokyo-international-university.png';
import kudanInstituteTokyoLogo from '@/assets/universities/kudan-institute-tokyo.png';

type JapanPartnerUniversity = {
  name: string;
  shortLabel: string;
  logo?: string;
};

const universities: JapanPartnerUniversity[] = [
  { name: 'International College of Liberal Arts, Kofu', shortLabel: 'iCLA', logo: iclaKofuLogo },
  { name: 'Tokyo International University, Kawagoe', shortLabel: 'TIU', logo: tokyoInternationalUniversityLogo },
  {
    name: 'University of Idaho (BS in Electrical Engineering Only)',
    shortLabel: 'U of I',
    logo: universityOfIdahoLogo,
  },
  {
    name: 'Kudan Institute of Japanese language & Culture, Tokyo',
    shortLabel: 'KILC',
    logo: kudanInstituteTokyoLogo,
  },
];

const cardShadow = 'shadow-[0_2px_4px_rgba(0,0,0,0.05)]';

export default function JapanPopularUniversities() {
  return (
    <section className="section-padding bg-[#FAFAFA] dark:bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block font-sans text-xs font-bold tracking-wider uppercase text-[#C5A059] mb-4">
              Top Universities
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#001A33] dark:text-foreground">
              Popular Universities in Japan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">
            {universities.map((uni) => (
              <div
                key={uni.name}
                className={`flex items-center gap-4 rounded-[10px] bg-white dark:bg-card border border-[#E0E0E0] dark:border-border px-5 py-[15px] min-h-[88px] ${cardShadow}`}
              >
                <div className="h-[50px] w-[50px] shrink-0 rounded-md bg-white dark:bg-background border border-[#E0E0E0] dark:border-border flex items-center justify-center overflow-hidden">
                  {uni.logo ? (
                    <img
                      src={uni.logo}
                      alt={`${uni.name} logo`}
                      className="h-full w-full object-contain p-1"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-[10px] font-semibold text-[#333333] dark:text-foreground tracking-wide text-center leading-tight px-1">
                      {uni.shortLabel}
                    </span>
                  )}
                </div>
                <p className="font-sans text-sm md:text-base font-medium text-[#333333] dark:text-foreground/90 leading-snug">
                  {uni.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <button
              type="button"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white h-11 px-6 py-2 font-semibold"
            >
              View More &gt;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
