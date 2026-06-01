import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DubaiCostInsights from '@/components/destination/DubaiCostInsights';
import dubaiImg from '@/assets/countries/dubai.jpg';

const dubaiDescription =
  'Studying in Dubai comes with a dual benefit of accessing global campuses of universities of world repute and job opportunities of a booming economy at the same time. Institutions in Dubai have affiliations with international universities, offer a wide range of programs suiting your academic pursuits and have world class learning facilities. Dubai is among the fastest growing world economies and has an entrepreneurial ecosystem that creates hundreds of thousands of new jobs in diverse areas. Presence of renowned global universities and a robust economy makes studying in Dubai a very lucrative choice.';

const dubaiHighlights = [
  'Dubai - a popular student city',
  'Institutions in Dubai are affiliated with top international universities in Australia and The UK',
  'Global tourism and entertainment hub',
  'A safe city and a modern design capital',
  'Excellent full time and part time job opportunities for international students',
  'Global knowledge hub',
  'Paid - Unpaid internship opportunities for the students',
  'Affordable tuition fee and living expenses with plenty of scholarships',
];

const dubaiUniversities = [
  'University of Birmingham, Dubai Campus',
  'Curtin University, Dubai Campus',
  'University of Wollongong, Dubai Campus',
  'Heriot Watt University, Dubai Campus',
  'Murdoch University, Dubai Campus',
  'University of Bradford, Dubai Campus',
  'American University in the Emirates, Dubai',
  'Canadian University Dubai',
  'Birla Institute of Technology and Science (BITS Pilani), Dubai Campus',
  'American University in Dubai, Dubai',
];

const dubaiPopularCourses = [
  {
    name: 'Tourism & Hospitality Management',
    detail: 'Industry-aligned pathways for global service and tourism careers',
    tag: 'In Demand',
  },
  {
    name: 'Business & Management',
    detail: 'High employability across international sectors and leadership roles',
    tag: 'Top Choice',
  },
  {
    name: 'Aerospace Engineering',
    detail: 'Technical programs linked to advanced aviation and innovation sectors',
    tag: 'Future Ready',
  },
  {
    name: 'Civil Engineering/Construction Management',
    detail: 'Career-focused training for infrastructure and urban development',
    tag: 'Career Path',
  },
  {
    name: 'Architecture',
    detail: 'Creative and technical learning for modern built-environment careers',
    tag: 'Creative',
  },
];

// Dynamically import all university logos from the assets folder
const universityLogos = import.meta.glob('@/assets/universities/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

const getUniversityLogoLabel = (name: string) => {
  const labels: Record<string, string> = {
    'University of Birmingham, Dubai Campus': 'BIRMINGHAM',
    'Curtin University, Dubai Campus': 'CURTIN',
    'University of Wollongong, Dubai Campus': 'WOLLONGONG',
    'Heriot Watt University, Dubai Campus': 'HERIOT WATT',
    'Murdoch University, Dubai Campus': 'MURDOCH',
    'University of Bradford, Dubai Campus': 'BRADFORD',
    'Canadian University Dubai': 'CUD',
    'American University in Dubai, Dubai': 'AUD',
    'Batterjee Medical College, Dubai Campus': 'BMC',
  };

  return labels[name] || name.split(' ').filter((part) => !['of', 'in', 'the', 'and'].includes(part.toLowerCase())).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
};

const getUniversityLogoImage = (name: string) => {
  const manualMapping: Record<string, string> = {
    'University of Birmingham, Dubai Campus': 'university-of-birmingham-dubai.png',
    'Curtin University, Dubai Campus': 'curtin-university-dubai.png',
    'University of Wollongong, Dubai Campus': 'university-of-wollongong-dubai.png',
    'Heriot Watt University, Dubai Campus': 'heriot-watt-university-dubai.png',
    'Murdoch University, Dubai Campus': 'murdoch-university-dubai.png',
    'University of Bradford, Dubai Campus': 'university-of-bradford-dubai.png',
    'Canadian University Dubai': 'canadian-university-dubai.png',
    'American University in Dubai, Dubai': 'american-university-in-dubai.png',
    'Batterjee Medical College, Dubai Campus': 'batterjee-medical-college-logo.png',
    'University of Stirling, RAK Campus': 'university-of-stirling-rak-logo.png',
    'American University of Ras Al Khaimah': 'american-university-of-ras-al-khaimah-logo.png',
    'Bath Spa University, Ras Al-Khaimah': 'bath-spa-university-rak-logo.png',
    'University of Greater Manchester, Ras Al Khaimah': 'university-of-greater-manchester-rak-logo.png',
    'Northwood University, RAK Campus': 'northwood-university-rak-logo.png',
    'Jaipur National University (Only UG)': 'jaipur-national-university-rak-logo.png',
    'International American University, RAK Campus': 'international-american-university-rak-logo.png',
    'Whitecliffe College, RAK Campus': 'whitecliffe-college-rak-logo.png',
    'Royal Roads University': 'royal-roads-university-rak-logo.png',
    'Ajman University': 'ajman-university-logo.png',
    'Global University College, Ajman': 'global-university-college-ajman-logo.png',
    'Success Point College (SPC), Sharjah': 'success-point-college-sharjah-logo.png',
    'Britts Imperial University College, Sharjah': 'britts-imperial-university-college-logo.png',
  };

  const filename = manualMapping[name] || `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-logo.png`;
  
  const assetKey = Object.keys(universityLogos).find(key => {
    const lowerKey = key.toLowerCase();
    // Special case for Marangoni campuses to use the same logo
    if (name.toLowerCase().includes('istituto marangoni') && lowerKey.endsWith('istituto-marangoni-logo.png')) {
      return true;
    }
    return lowerKey.endsWith(filename.toLowerCase()) || 
           (manualMapping[name] && key.endsWith(manualMapping[name]));
  });

  return assetKey ? universityLogos[assetKey] : undefined;
};

export default function DubaiUAE() {
  useScrollReveal();

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="relative overflow-hidden py-24 md:py-32">
          <div className="absolute inset-0">
            <img
              src={dubaiImg}
              alt="Dubai cover"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-primary/75" />
          </div>
          <div className="container-custom relative z-10 text-center">
            <span className="mb-6 block text-6xl md:text-8xl">🇦🇪</span>
            <h1 className="mb-4 font-serif text-4xl font-bold text-white md:text-5xl lg:text-6xl">
              Study in Dubai
            </h1>
            <p className="mx-auto mb-8 max-w-3xl text-xl font-medium text-white/80 md:text-2xl">
              Global education opportunities in one of the fastest-growing international study hubs.
            </p>
            <div className="flex flex-col justify-center gap-4 sm:flex-row">
              <Button variant="gold" size="lg" asChild>
                <Link to="/apply">Apply Now</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                <Link to="/book-counseling">Free Counseling</Link>
              </Button>
            </div>
          </div>
        </section>

        <section id="uae-main-content" className="section-padding bg-background">
          <div className="container-custom scroll-reveal">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                About the Destination
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Study in Dubai?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {dubaiDescription}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {dubaiHighlights.map((reason, index) => (
                <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border card-hover">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Star className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-foreground font-medium">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <DubaiCostInsights />
        <section id="destination-universities" className="scroll-mt-24 bg-background pt-0 pb-16 md:pb-24">
          <div className="container-custom scroll-reveal">
            <div className="text-center mb-16">
              <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                Top Universities
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Best Universities in Dubai (UAE)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {dubaiUniversities.map((university) => (
                <div key={university} className="bg-card border border-border rounded-2xl px-5 py-4 card-hover group min-h-[88px] flex items-center gap-4">
                  <div className="h-14 w-16 rounded-md border border-border bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    {getUniversityLogoImage(university) ? (
                      <img
                        src={getUniversityLogoImage(university)!}
                        alt={`${university} logo`}
                        className="h-11 w-14 object-contain rounded-md"
                        loading="lazy"
                      />
                    ) : (
                      <span className="text-[11px] font-bold text-primary text-center leading-tight px-1">
                        {getUniversityLogoLabel(university)}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-semibold text-sm md:text-base text-foreground leading-snug group-hover:text-primary transition-colors">
                      {university}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex justify-center">
              <Button
                type="button"
                asChild
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white h-11 px-6 py-2 font-semibold"
              >
                <Link to="/universities?country=dubai">View More &gt;</Link>
              </Button>
            </div>
          </div>
        </section>
        <section className="bg-background pt-0 pb-16 md:pb-24">
          <div className="container-custom scroll-reveal">
            <div className="max-w-3xl mx-auto">
              <div>
                <div className="mb-5">
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                    Popular Courses in Dubai
                  </h3>
                  <p className="text-muted-foreground mt-2">
                    Industry-aligned programs with strong career outcomes
                  </p>
                </div>
                <div className="space-y-3">
                  {dubaiPopularCourses.map((course) => (
                    <div
                      key={course.name}
                      className="rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm hover:border-accent/40"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <Star className="h-4 w-4 text-accent fill-accent/90 shrink-0 mt-1" />
                          <div>
                            <p className="text-foreground font-semibold leading-tight">{course.name}</p>
                            <p className="text-sm text-muted-foreground mt-1">{course.detail}</p>
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold rounded-full px-2.5 py-1 bg-accent/15 text-accent border border-accent/30 shrink-0">
                          {course.tag}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
