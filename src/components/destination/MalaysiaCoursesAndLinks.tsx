import { Star } from 'lucide-react';

const courses = [
  {
    name: 'Education',
    detail: 'Career-oriented pathways for teaching and academic leadership',
    tag: 'Career Path',
  },
  {
    name: 'Arts and Humanities',
    detail: 'Creative and analytical programs with global relevance',
    tag: 'Creative',
  },
  {
    name: 'Social Sciences, Business and Law',
    detail: 'Interdisciplinary study aligned with modern professional roles',
    tag: 'Top Choice',
  },
  {
    name: 'Science, Mathematics and Computing',
    detail: 'Strong foundation for research, analytics, and tech careers',
    tag: 'Research',
  },
  {
    name: 'Engineering, Manufacturing and Construction',
    detail: 'Industry-ready learning for infrastructure and production sectors',
    tag: 'In Demand',
  },
  {
    name: 'Tourism, Hospitality and Management',
    detail: 'Service-sector programs with strong international opportunities',
    tag: 'Growth',
  },
  {
    name: 'Medical Science',
    detail: 'Healthcare-focused programs with practical academic exposure',
    tag: 'Future Ready',
  },
];

export default function MalaysiaCoursesAndLinks() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in Malaysia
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
