import { Link } from 'react-router-dom';
import { CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import rasAlKhaimahImg from '@/assets/countries/ras-al-khaimah.png';

const intro =
  'Ras Al Khaimah is an emerging education hub that offers specialized courses and a tranquil learning environment. It is ideal for students looking for quality education combined with a relaxed lifestyle.';

const quickFacts = [
  'Home to universities focused on engineering, business, and tourism',
  'Affordable living and study costs',
  'Access to beautiful natural landscapes and outdoor activities',
  'Increasing number of partnerships with international universities',
  'Growing focus on research and community engagement',
];

export default function UAERasAlKhaimahSection() {
  return (
    <section id="uae-ras-al-khaimah" className="py-6 md:py-8 bg-background">
      <div className="container-custom scroll-reveal">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8">
          <div className="flex flex-col gap-8 items-start lg:flex-row">
            <div className="order-2 min-w-0 flex-1 lg:order-1">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="https://flagcdn.com/w80/ae.png"
                  alt="UAE flag"
                  className="w-10 h-7 object-cover rounded shadow-sm border border-border shrink-0"
                />
                <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Ras Al Khaimah</h3>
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

            <div className="order-1 w-full overflow-hidden rounded-2xl border border-border lg:order-2 lg:w-[36%]">
              <img
                src={rasAlKhaimahImg}
                alt="Ras Al Khaimah — study destination"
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
