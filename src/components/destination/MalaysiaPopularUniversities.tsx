type MalaysiaUniversity = {
  name: string;
  logo?: string;
  shortLabel: string;
};

const universities: MalaysiaUniversity[] = [
  {
    name: 'Monash University, Malaysia Campus',
    logo: '/universities/monash-university-malaysia-campus-logo.png',
    shortLabel: 'MONASH',
  },
  {
    name: 'University of Southampton, Malaysia Campus',
    logo: '/universities/southampton-logo.png',
    shortLabel: 'SOTON',
  },
  {
    name: 'University of Nottingham, Malaysia Campus',
    logo: '/universities/nottingham-logo.png',
    shortLabel: 'NOTTINGHAM',
  },
  {
    name: 'Universiti Sains Malaysia',
    logo: '/universities/universiti-sains-malaysia-logo.png',
    shortLabel: 'USM',
  },
  {
    name: 'University of Wollongong, Malaysia Campus',
    logo: '/universities/wollongong-logo.png',
    shortLabel: 'UOW',
  },
  {
    name: "Taylor's University, Malaysia",
    logo: '/universities/taylors-university-malaysia-logo.png',
    shortLabel: 'TAYLOR',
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
    name: 'Swinburne University of Technology, Sarawak Campus',
    logo: '/universities/swinburne-university-of-technology-sarawak-campus-logo.png',
    shortLabel: 'SWIN',
  },
  {
    name: 'University of Kuala Lumpur',
    logo: '/universities/university-of-kuala-lumpur-logo.png',
    shortLabel: 'UniKL',
  },
  {
    name: 'Sunway University, Petaling Jaya',
    shortLabel: 'SUNWAY',
  },
  {
    name: 'Asia Pacific University of Technology and Innovation (APU)',
    shortLabel: 'APU',
  },
  {
    name: 'Universiti Malaysia Pahang Al-Sultan Abdullah, Pekan',
    shortLabel: 'UMP',
  },
  {
    name: 'Universiti Tun Abdul Razak',
    shortLabel: 'UNIRAZAK',
  },
  {
    name: 'Tunku Abdul Rahman University of Management and Technology',
    shortLabel: 'TAR UMT',
  },
  {
    name: 'MILA University',
    shortLabel: 'MILA',
  },
  {
    name: 'Sunway Le Cordon Bleu, Malaysia',
    shortLabel: 'LCB',
  },
  {
    name: 'INTI International University',
    shortLabel: 'INTI',
  },
  {
    name: 'Raffles University, Malaysia Campus',
    shortLabel: 'RAFFLES',
  },
  {
    name: 'Raffles College of Higher Education, Malaysia',
    shortLabel: 'RCHE',
  },
  {
    name: 'MDIS Malaysia, Gelang Patah',
    logo: '/universities/management-development-institute-of-singapore-mdis-logo.png',
    shortLabel: 'MDIS',
  },
  {
    name: 'Lincoln University College, Kota Bharu',
    shortLabel: 'LUC',
  },
  {
    name: 'Asia e University',
    shortLabel: 'AeU',
  },
  {
    name: 'Alfa University College, Subang Jaya',
    shortLabel: 'ALFA',
  },
  {
    name: 'XCL World Academy',
    shortLabel: 'XCL',
  },
];

const cardShadow = 'shadow-[0_2px_4px_rgba(0,0,0,0.05)]';

export default function MalaysiaPopularUniversities() {
  return (
    <section className="section-padding bg-[#FAFAFA] dark:bg-background">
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
                  {university.logo ? (
                    <img
                      src={university.logo}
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
