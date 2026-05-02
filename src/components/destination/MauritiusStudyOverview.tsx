import { Star } from 'lucide-react';

const intro =
  'With one of the finest education systems, the country has very affordable degree programs making it an ideal destination for international students. The country has an education system with a unique blend of African, Asia and European influences. Also, it is home to many foreign universities. The universities provide a broad range of programs and specializations for international students.';

const quickFacts = [
  'Affordable destination',
  'Seamless visa process',
  'Part-time work opportunities available for 20 hours per week',
  'Plethora of opportunities for career growth',
  'English is the official language',
  'IELTS waiver is possible',
];

export default function MauritiusStudyOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
            About the Destination
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">Why Study in Mauritius?</h2>
          <p className="text-muted-foreground text-lg leading-relaxed">{intro}</p>
        </div>

        <div className="max-w-6xl mx-auto">
          <h2 className="mb-6 text-left font-serif text-3xl font-bold text-foreground md:mb-8 md:text-4xl">
            Quick facts
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickFacts.map((text) => (
              <div key={text} className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border shadow-sm card-hover">
                <div
                  className="h-10 w-10 shrink-0 rounded-lg bg-[#FDF8EC] dark:bg-amber-950/35 flex items-center justify-center border border-amber-100/80 dark:border-amber-900/40"
                  aria-hidden
                >
                  <Star className="h-[18px] w-[18px] text-accent fill-transparent" strokeWidth={1.85} />
                </div>
                <p className="text-foreground font-medium text-left leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
