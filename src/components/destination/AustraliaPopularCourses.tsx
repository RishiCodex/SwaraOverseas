import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Business & Management',
    detail: 'High employability across global business sectors and leadership roles',
    tag: 'Top Choice',
  },
  {
    name: 'Engineering & Built Environment',
    detail: 'Industry-connected programs with strong practical and design pathways',
    tag: 'In Demand',
  },
  {
    name: 'Computer Science & Information Technology',
    detail: 'Future-ready learning in software, data, AI, and digital systems',
    tag: 'Future Ready',
  },
  {
    name: 'Health & Nursing',
    detail: 'Career-focused education with clinical and public health opportunities',
    tag: 'Career Path',
  },
  {
    name: 'Sciences',
    detail: 'Research-focused programs with lab-based and analytical exposure',
    tag: 'Research',
  },
];

export default function AustraliaPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Popular Courses in Australia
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
