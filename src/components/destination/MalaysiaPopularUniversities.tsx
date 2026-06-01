import { Link } from 'react-router-dom';

type MalaysiaUniversity = {
  name: string;
  logo?: string;
  shortLabel: string;
};

const universities: MalaysiaUniversity[] = [
  {
    name: 'Monash University, Malaysia Campus',
    logo: '/universities/monash-university-malaysia-logo.png',
    shortLabel: 'MONASH',
  },
  {
    name: 'University of Southampton, Malaysia Campus',
    logo: '/universities/university-of-southampton-malaysia-logo.png',
    shortLabel: 'SOUTHAMPTON',
  },
  {
    name: 'University of Nottingham, Malaysia Campus',
    logo: '/universities/university-of-nottingham-malaysia-logo.png',
    shortLabel: 'NOTTINGHAM',
  },
  {
    name: 'Universiti Sains Malaysia',
    logo: '/universities/universiti-sains-malaysia-logo.png',
    shortLabel: 'USM',
  },
  {
    name: 'University of Wollongong, Malaysia Campus',
    logo: '/universities/university-of-wollongong-malaysia-logo.png',
    shortLabel: 'UOW',
  },
  {
    name: "Taylor's University, Malaysia",
    logo: '/universities/taylors-university-malaysia-logo.png',
    shortLabel: 'TAYLOR',
  },
  {
    name: 'University of Reading Malaysia, (Only UG)',
    logo: '/universities/university-of-reading-malaysia-logo.png',
    shortLabel: 'READING',
  },
  {
    name: 'UCSI University, Kuala Lumpur',
    logo: '/universities/ucsi-university-kuala-lumpur-logo.png',
    shortLabel: 'UCSI',
  },
  {
    name: 'Heriot-Watt University, Malaysia Campus',
    logo: '/universities/heriot-watt-university-malaysia-campus-logo.png',
    shortLabel: 'HERIOT',
  },
  {
    name: 'Universiti Utara Malaysia',
    logo: '/universities/universiti-utara-malaysia-logo.png',
    shortLabel: 'UUM',
  },
];

// Dynamically import all university logos from the assets folder
const universityLogos = import.meta.glob('@/assets/universities/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const getUniversityLogoImage = (logoPath: string) => {
  if (!logoPath) return undefined;
  const filename = logoPath.split('/').pop()?.toLowerCase();
  if (!filename) return undefined;
  
  const assetKey = Object.keys(universityLogos).find(key => {
    return key.toLowerCase().endsWith(filename);
  });
  
  return assetKey ? universityLogos[assetKey] : undefined;
};

const cardShadow = 'shadow-[0_2px_4px_rgba(0,0,0,0.05)]';

export default function MalaysiaPopularUniversities() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block font-sans text-xs font-bold tracking-wider uppercase text-[#C5A059] mb-4">
              Top Universities
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-[#001A33] dark:text-foreground">
              Best Universities in Malaysia
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {universities.map((university) => (
              <div
                key={university.name}
                className={`flex items-center gap-4 rounded-[10px] bg-white dark:bg-card border border-[#E0E0E0] dark:border-border px-5 py-[15px] min-h-[88px] ${cardShadow}`}
              >
                <div className="h-[50px] w-[50px] shrink-0 rounded-md bg-white dark:bg-background border border-[#E0E0E0] dark:border-border flex items-center justify-center overflow-hidden">
                  {getUniversityLogoImage(university.logo || '') ? (
                    <img
                      src={getUniversityLogoImage(university.logo || '')!}
                      alt={`${university.name} logo`}
                      className="h-9 w-10 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-[10px] font-semibold text-[#333333] dark:text-foreground tracking-wide">
                      {university.shortLabel}
                    </span>
                  )}
                </div>
                <p className="font-sans text-sm md:text-base font-medium text-[#333333] dark:text-foreground/90 leading-snug">
                  {university.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Link
              to="/universities?country=malaysia"
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white h-11 px-6 py-2 font-semibold"
            >
              View More &gt;
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
