import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Engineering & Technology',
    detail: 'High employability across research and industry sectors',
    tag: 'Top Choice',
  },
  {
    name: 'Computer Science & Information Technology',
    detail: 'Strong demand in digital innovation and software roles',
    tag: 'In Demand',
  },
  {
    name: 'Business & Management',
    detail: 'Career-focused programs with global business exposure',
    tag: 'Career Path',
  },
  {
    name: 'Creative Arts & Humanities',
    detail: 'Interdisciplinary learning with cultural and design depth',
    tag: 'Creative',
  },
  {
    name: 'Social Sciences',
    detail: 'Research-oriented programs for public and policy impact',
    tag: 'Research',
  },
];

export default function GermanyPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <div className="mb-5 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Popular Courses in Germany
            </h2>
            <p className="mt-2 text-muted-foreground">
              Industry-aligned programs with strong career outcomes
            </p>
          </div>
          <div className="space-y-3">
            {popularCourses.map((course) => (
              <div
                key={course.name}
                className="rounded-xl border border-border bg-card px-4 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <Star className="mt-1 h-4 w-4 shrink-0 fill-accent/90 text-accent" />
                    <div>
                      <p className="font-semibold leading-tight text-foreground">{course.name}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{course.detail}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-accent/30 bg-accent/15 px-2.5 py-1 text-[11px] font-semibold text-accent">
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
