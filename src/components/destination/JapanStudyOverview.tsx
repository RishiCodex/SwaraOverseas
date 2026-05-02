import { Star } from 'lucide-react';

const intro =
  "Japan stands out as a study destination where some of the world's most advanced technologies exist alongside centuries-old traditions. International students will find a wide selection of academic programs across fields such as Technology, Business, Arts, and Science. The country's strong education system, combined with its focus on innovation and practical learning, helps students develop the skills needed for international career opportunities.";

const reasons = [
  'Japan has one of the most advanced and respected education systems in the world',
  'Home to globally ranked universities and leading research institutions',
  'Strong focus on innovation, technology, and research-based learning',
  'Exposure to cutting-edge industries like robotics, engineering, and artificial intelligence',
  'Wide range of scholarships from MEXT and universities for international students',
  'Part-time work while studying, a safe environment, and strong global career pathways',
];

export default function JapanStudyOverview() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-4xl mx-auto text-center mb-14 md:mb-16">
          <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
            About the Destination
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
            Why Study in Japan?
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
