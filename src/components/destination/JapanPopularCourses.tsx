import { Star } from 'lucide-react';

const courses = [
  {
    name: 'Engineering & Technology',
    detail: 'Strong demand in innovation and advanced technical roles',
    tag: 'In Demand',
  },
  {
    name: 'Healthcare & Medicine',
    detail: 'Career-focused pathways in clinical and healthcare sectors',
    tag: 'Career Path',
  },
  {
    name: 'Information Technology',
    detail: 'Digital-first programs for software and technology careers',
    tag: 'Future Ready',
  },
  {
    name: 'Japanese Language & Culture',
    detail: 'Specialized study for language proficiency and cultural insight',
    tag: 'Specialized',
  },
  {
    name: 'Business & Economics',
    detail: 'High employability across global business sectors',
    tag: 'Top Choice',
  },
  {
    name: 'Environmental Science',
    detail: 'Research-oriented programs with sustainability focus',
    tag: 'Research',
  },
  {
    name: 'Animation & Game Design',
    detail: 'Creative programs with strong international industry relevance',
    tag: 'Creative',
  },
];

export default function JapanPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in Japan
              </h2>
              <p className="text-muted-foreground mt-2">
                Industry-aligned programs with strong career outcomes
              </p>
            </div>
            <ul className="space-y-3">
              {courses.map((course) => (
                <li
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
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
