import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Business, Accounts and Finance',
    detail: 'Strong career pathways across corporate and financial sectors',
    tag: 'Top Choice',
  },
  {
    name: 'Hospitality and Tourism',
    detail: 'Industry-focused learning with global service exposure',
    tag: 'In Demand',
  },
  {
    name: 'Engineering and Architecture',
    detail: 'Technical and design-oriented programs with practical training',
    tag: 'Career Path',
  },
  {
    name: 'Medical and Nursing',
    detail: 'Healthcare programs aligned with international standards',
    tag: 'Research',
  },
  {
    name: 'Psychology',
    detail: 'Applied behavioral science pathways with modern curriculum',
    tag: 'Impact',
  },
  {
    name: 'Design',
    detail: 'Creative programs with portfolio and studio-based development',
    tag: 'Creative',
  },
  {
    name: 'Sports & Exercise',
    detail: 'Performance and wellness-focused studies with practical exposure',
    tag: 'Active',
  },
];

export default function CyprusPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Popular Courses in Cyprus
            </h2>
            <p className="text-muted-foreground mt-2">
              Industry-aligned programs with strong career outcomes
            </p>
          </div>
          <div className="space-y-3">
            {popularCourses.map((course) => (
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
    </section>
  );
}
