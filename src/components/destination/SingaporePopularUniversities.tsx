type SingaporeUniversity = {
  name: string;
  logo?: string;
  shortLabel: string;
};

const universities: SingaporeUniversity[] = [
  {
    name: 'National University of Singapore (SCALE and ISS)',
    logo: '/universities/nus-scale-iss-logo.png',
    shortLabel: 'NUS',
  },
  {
    name: 'Technical University of Munich Asia (Only PG)',
    logo: '/universities/technical-university-of-munich-asia-logo.png',
    shortLabel: 'TUM',
  },
  {
    name: 'Singapore University of Technology and Design (SUTD)',
    logo: '/universities/sutd-logo.png',
    shortLabel: 'SUTD',
  },
  {
    name: 'Curtin Singapore',
    logo: '/universities/curtin-singapore-logo.png',
    shortLabel: 'CURTIN',
  },
  {
    name: 'James Cook University (JCU)',
    logo: '/universities/james-cook-university-jcu-logo.png',
    shortLabel: 'JCU',
  },
  {
    name: 'Embry-Riddle Aeronautical University Asia',
    logo: '/universities/embry-riddle-aeronautical-university-asia-logo.png',
    shortLabel: 'ERAU',
  },
  {
    name: 'SIM Global Education',
    logo: '/universities/sim-global-education-logo.png',
    shortLabel: 'SIM',
  },
  {
    name: 'S P Jain School of Global Management',
    logo: '/universities/sp-jain-school-of-global-management-logo.png',
    shortLabel: 'SPJ',
  },
  {
    name: 'Management Development Institute of Singapore (MDIS)',
    logo: '/universities/management-development-institute-of-singapore-mdis-logo.png',
    shortLabel: 'MDIS',
  },
  {
    name: 'PSB Academy',
    logo: '/universities/psb-academy-logo.png',
    shortLabel: 'PSB',
  },
];

export default function SingaporePopularUniversities() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
              Top Universities
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
              Best Universities in Singapore
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {universities.map((university) => (
              <div
                key={university.name}
                className="flex items-center gap-4 rounded-2xl bg-card border border-border px-5 py-4 min-h-[88px]"
              >
                <div className="h-12 w-14 rounded-md bg-white border border-border flex items-center justify-center flex-shrink-0 overflow-hidden">
                  {university.logo ? (
                    <img
                      src={university.logo}
                      alt={`${university.name} logo`}
                      className="h-9 w-12 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-[11px] font-semibold text-foreground tracking-wide">
                      {university.shortLabel}
                    </span>
                  )}
                </div>
                <p className="text-sm md:text-base text-foreground leading-snug">{university.name}</p>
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
