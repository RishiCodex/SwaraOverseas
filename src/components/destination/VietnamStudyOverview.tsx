import { Star } from 'lucide-react';

const intro =
  'Most of the Institutes and universities have international tie-ups. Vietnam is inexpensive study destination with low tuition fees and vibrant student life. Friendly locals, rich culture and admirable beauty of the country, offer students plenty to explore. Vietnam degrees are accepted worldwide. The country offers a wide variety of specialized programs that meet students’ career needs';

const reasons = [
  'Scholarships are available based on academic profile',
  '3-hour flights from India make the destination easily accessible',
  'Inexpensive cost of living and education',
  'Part-time work is allowed for 20 hours a week',
  'Excellent Weather Conditions',
  'Easy visa procedures',
];

export default function VietnamStudyOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
            About the Destination
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Why Study in Vietnam?
          </h2>
          <p className="text-muted-foreground text-lg leading-relaxed">{intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {reasons.map((reason) => (
            <div
              key={reason}
              className="flex items-center gap-4 p-6 rounded-2xl bg-card border border-border shadow-sm card-hover"
            >
              <div
                className="h-10 w-10 shrink-0 rounded-lg bg-[#FDF8EC] dark:bg-amber-950/35 flex items-center justify-center border border-amber-100/80 dark:border-amber-900/40"
                aria-hidden
              >
                <Star className="h-[18px] w-[18px] text-accent fill-transparent" strokeWidth={1.85} />
              </div>
              <p className="text-foreground font-medium text-left leading-relaxed">{reason}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
