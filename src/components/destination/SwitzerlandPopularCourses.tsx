import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Hospitality and Tourism',
    detail: 'Global career pathways in hospitality and service leadership',
    tag: 'Top Choice',
  },
  {
    name: 'Business Administration and Management',
    detail: 'Industry-aligned management education with practical exposure',
    tag: 'In Demand',
  },
  {
    name: 'Culinary Arts',
    detail: 'Skill-focused programs for professional culinary careers',
    tag: 'Creative',
  },
  {
    name: 'Healthcare and Sports Management',
    detail: 'Specialized training for health, wellness, and sports sectors',
    tag: 'Career Path',
  },
  {
    name: 'Entrepreneurship',
    detail: 'Innovation-oriented learning for startup and business growth',
    tag: 'Impact',
  },
];

export default function SwitzerlandPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Popular Courses in Switzerland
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
