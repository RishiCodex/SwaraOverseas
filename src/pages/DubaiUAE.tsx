import { Link } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DubaiCostInsights from '@/components/destination/DubaiCostInsights';
import dubaiImg from '@/assets/countries/dubai.jpg';
import universityOfBirminghamDubaiLogo from '@/assets/universities/university-of-birmingham-dubai.png';
import curtinUniversityDubaiLogo from '@/assets/universities/curtin-university-dubai.png';
import universityOfWollongongDubaiLogo from '@/assets/universities/university-of-wollongong-dubai.png';
import heriotWattUniversityDubaiLogo from '@/assets/universities/heriot-watt-university-dubai.png';
import murdochUniversityDubaiLogo from '@/assets/universities/murdoch-university-dubai.png';
import universityOfBradfordDubaiLogo from '@/assets/universities/university-of-bradford-dubai.png';
import canadianUniversityDubaiLogo from '@/assets/universities/canadian-university-dubai.png';
import bitsPilaniDubaiLogo from '@/assets/universities/bits-pilani-dubai.png';
import americanUniversityInDubaiLogo from '@/assets/universities/american-university-in-dubai.png';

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
  'Symbiosis International University, Dubai Campus',
  'Middlesex University, Dubai Campus',
  'De Montfort University, Dubai Campus',
  'Manipal Academy of Higher Education (MAHE), Dubai Campus',
  'Rochester Institute of Technology Dubai (RIT Dubai)',
  'Dubai Institute of Design and Innovation, Dubai',
  'Hult International Business School, Dubai Campus',
  'S P Jain School of Global Management, Dubai Campus',
  'EM Normandie, Dubai Campus',
  'Synergy University, Dubai Campus',
  'Emirates Aviation University, Dubai',
  'University of Europe for Applied Sciences, Dubai',
  'Istituto Marangoni Fashion and Design School, Dubai',
  'SAE University College, Dubai (Only UG)',
  'Institute of Management Technology (IMT), Dubai',
  'Global Business Studies - GBS Dubai',
  'Idea Academy, Dubai (Except Students from Punjab, Haryana & Kerala)',
  'Istituto Marangoni, Mumbai, India and Dubai, UAE',
  'UK College of Business and Computing, Dubai Campus',
  'Regent Middle East, Dubai',
  'INTO University Study Centre',
  'Institute of Business, Technology and Engineering, Dubai',
  'Nest Academy of Management Education, Dubai',
  'The Woolwich Institute, Dubai',
  'Batterjee Medical College, Dubai Campus',
  'SKEMA Business School, Dubai Campus',
  'George Brown Polytechnic',
  'Grand Sud Tourism School',
  'Brookstone Institute of Global Studies (BIGS)',
  'Mount Institute of Business Development',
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

const getUniversityLogoLabel = (name: string) =>
  name
    .split(' ')
    .filter((part) => !['of', 'in', 'the', 'and'].includes(part.toLowerCase()))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const getUniversityLogoImage = (name: string) => {
  if (name === 'University of Birmingham, Dubai Campus') {
    return universityOfBirminghamDubaiLogo;
  }
  if (name === 'Curtin University, Dubai Campus') {
    return curtinUniversityDubaiLogo;
  }
  if (name === 'University of Wollongong, Dubai Campus') {
    return universityOfWollongongDubaiLogo;
  }
  if (name === 'Heriot Watt University, Dubai Campus') {
    return heriotWattUniversityDubaiLogo;
  }
  if (name === 'Murdoch University, Dubai Campus') {
    return murdochUniversityDubaiLogo;
  }
  if (name === 'University of Bradford, Dubai Campus') {
    return universityOfBradfordDubaiLogo;
  }
  if (name === 'Canadian University Dubai' || name === 'Canadian University, Dubai') {
    return canadianUniversityDubaiLogo;
  }
  if (name === 'Birla Institute of Technology and Science (BITS Pilani), Dubai Campus') {
    return bitsPilaniDubaiLogo;
  }
  if (name === 'American University in Dubai, Dubai') {
    return americanUniversityInDubaiLogo;
  }
  return null;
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
                  <div className="h-12 w-14 rounded-md border border-border bg-white flex items-center justify-center shadow-sm flex-shrink-0">
                    {getUniversityLogoImage(university) ? (
                      <img
                        src={getUniversityLogoImage(university)!}
                        alt={`${university} logo`}
                        className="h-9 w-12 object-contain rounded-md"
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
