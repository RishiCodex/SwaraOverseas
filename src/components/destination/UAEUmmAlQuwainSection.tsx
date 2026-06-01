import { Link } from 'react-router-dom';
import { CheckCircle, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import dubaiImg from '@/assets/countries/dubai.jpg';

const intro =
  "Umm Al Quwain is one of the UAE's most welcoming and student-friendly emirates. Known for its calm environment, cultural heritage, and growing educational infrastructure, it provides an excellent setting for international students who wish to study in a peaceful yet well-connected city. With close access to Dubai and Sharjah, students can enjoy both the quiet of a smaller emirate and the opportunities of larger metropolitan hubs. Universities in Umm Al Quwain offer industry-relevant programs, affordable tuition fees, and a multicultural learning atmosphere, making it an ideal choice for students who value quality education in a supportive environment.";

const quickFacts = [
  'Safe and relaxed living environment for students',
  'Affordable study and living costs compared to larger cities',
  'Modern academic programs taught in English',
  'Easy access to Dubai and Sharjah for internships and networking',
  'Opportunities for part-time work while studying',
  'Strong cultural exposure with a close-knit community',
];

export default function UAEUmmAlQuwainSection() {
  return (
    <section className="py-6 md:py-8 bg-background">
      <div className="container-custom scroll-reveal">
        <div className="rounded-2xl border border-border bg-card p-6 shadow-sm md:p-8 lg:p-10">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-10">
            <div className="order-2 min-w-0 flex-1 lg:order-1 lg:max-w-[62%]">
              <div className="mb-4 flex items-center gap-3">
                <img
                  src="https://flagcdn.com/w80/ae.png"
                  alt="UAE flag"
                  className="w-10 h-7 object-cover rounded shadow-sm border border-border shrink-0"
                />
                <h3 className="font-serif text-2xl font-bold text-foreground md:text-3xl">Umm Al Quwain</h3>
              </div>
              <p className="mb-6 text-sm leading-relaxed text-muted-foreground md:text-base">{intro}</p>

              <h4 className="mb-4 flex items-center gap-2 font-serif font-semibold text-primary">
                <Globe className="h-5 w-5 shrink-0" aria-hidden />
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

            <div className="order-1 w-full shrink-0 overflow-hidden rounded-2xl border border-border lg:order-2 lg:w-[35%]">
              <img
                src={dubaiImg}
                alt="Umm Al Quwain — study destination"
                className="h-56 w-full object-cover md:h-64 lg:min-h-[280px] lg:object-cover"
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
