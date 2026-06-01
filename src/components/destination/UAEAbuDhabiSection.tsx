import { Link } from 'react-router-dom';
import { CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import abuDhabiImg from '@/assets/countries/abu-dhabi.jpg';

const intro =
  'The capital city, Abu Dhabi, blends rich cultural heritage with modern education facilities. It is home to prestigious institutions offering diverse courses in sciences, humanities, and management, supported by strong government initiatives in education.';

const quickFacts = [
  'Hosts branches of top global universities',
  'Scholarships available for high-achieving international students',
  'Focus on research and innovation in STEM fields',
  'Safe and student-friendly city with excellent infrastructure',
  'Strong support for student career development and placements',
];

export default function UAEAbuDhabiSection() {
  return (
    <section id="uae-abu-dhabi" className="py-6 md:py-8 bg-background">
      <div className="container-custom scroll-reveal">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-8 items-start lg:flex-row">
            <div className="order-2 min-w-0 flex-1 lg:order-2">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="https://flagcdn.com/w80/ae.png"
                  alt="UAE flag"
                  className="w-10 h-7 object-cover rounded shadow-sm border border-border shrink-0"
                />
                <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Abu Dhabi</h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>

              <h4 className="mb-4 flex items-center gap-2 font-serif font-semibold text-foreground">
                <Globe className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                Quick facts
              </h4>
              <ul className="mb-6 space-y-3">
                {quickFacts.map((fact) => (
                  <li key={fact} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden />
                    <span className="text-sm leading-relaxed text-muted-foreground md:text-[15px]">{fact}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                <Button variant="outline" size="sm" asChild>
                  <Link to="/book-counseling">Enquire Now</Link>
                </Button>
              </div>
            </div>

            <div className="order-1 w-full overflow-hidden rounded-2xl border border-border lg:order-1 lg:w-[36%]">
              <img
                src={abuDhabiImg}
                alt="Abu Dhabi — study destination"
                className="h-56 w-full object-cover md:h-64"
                style={{ objectPosition: '48% 42%' }}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
