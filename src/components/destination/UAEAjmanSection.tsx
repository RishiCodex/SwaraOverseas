import { Link } from 'react-router-dom';
import { CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ajmanImg from '@/assets/countries/ajman.png';

const intro =
'Ajman, the smallest of the seven emirates in the UAE, is rapidly establishing itself as a promising hub for higher education. Known for its calm environment, cultural richness, and increasing academic presence, Ajman offers an ideal setting for international students seeking quality education at competitive costs. The city’s proximity to Dubai and Sharjah further enhances access to broader professional and lifestyle opportunities.';

const quickFacts = [
  'Ajman - an emerging and student-friendly academic destination',
  'Hosts campuses affiliated with globally recognized universities',
  'Cost-effective tuition fees and lower living expenses',
  'Safe and peaceful atmosphere with modern urban infrastructure',
  'Access to internships and part-time work opportunities',
];

export default function UAEAjmanSection() {
  return (
    <section id="uae-ajman" className="py-6 md:py-8 bg-background">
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
                <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Ajman</h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>

              <h4 className="mb-4 flex items-center gap-2 font-serif font-semibold text-foreground">
                <Globe className="h-5 w-5 shrink-0 text-primary" aria-hidden />
                Quick Facts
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
                src={ajmanImg}
                alt="Ajman — study destination"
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
