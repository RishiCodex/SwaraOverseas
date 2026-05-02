import { Link } from 'react-router-dom';
import { CheckCircle, ChevronRight, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import dubaiMainImg from '@/assets/countries/dubai-main.png';

const intro =
  'Study in Dubai, a futuristic city that is home to over 60 world renowned university campuses and colleges and that offers plenty of higher education opportunities meeting your aspirations. Pursue a world class undergraduate or postgraduate degree from this destination and advance your career globally.';

const quickFacts = [
  'Dubai - a popular student city',
  'Institutions in Dubai are affiliated with top international universities in Australia and The UK',
  'Global tourism and entertainment hub',
  'A safe city and a modern design capital',
  'Excellent full time and part time job opportunities for international students',
];

interface UAEStudyOverviewProps {
  hideActions?: boolean;
}

export default function UAEStudyOverview({ hideActions = false }: UAEStudyOverviewProps) {
  return (
    <section id="uae-dubai" className="py-6 md:py-8 bg-background">
      <div className="container-custom scroll-reveal">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-8 items-start lg:flex-row">
            <div className="order-2 min-w-0 flex-1 lg:order-2">
              <div className="mb-4 flex items-center gap-3">
                <span className="text-4xl" aria-hidden>
                  AE
                </span>
                <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Dubai</h3>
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

              {!hideActions && (
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/book-counseling">Enquire Now</Link>
                  </Button>
                  <Button variant="ghost" size="sm" className="h-9 gap-0.5 px-2 text-primary hover:text-primary/90" asChild>
                    <Link to="/destinations/dubai-uae" className="inline-flex items-center font-medium">
                      Know More
                      <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
                    </Link>
                  </Button>
                </div>
              )}
            </div>

            <div className="order-1 w-full overflow-hidden rounded-2xl border border-border lg:order-1 lg:w-[36%]">
              <img
                src={dubaiMainImg}
                alt="Dubai — study destination"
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
