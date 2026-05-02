import { Star } from 'lucide-react';

const courses = [
  {
    name: 'Business Administration and Management',
    detail: 'High employability across global sectors and leadership roles',
    tag: 'Top Choice',
  },
  {
    name: 'Accounts and Finance',
    detail: 'Career-focused training in finance, accounting, and analytics',
    tag: 'In Demand',
  },
  {
    name: 'Musical Arts',
    detail: 'Creative programs with performance and industry exposure',
    tag: 'Creative',
  },
  {
    name: 'Creative, Media and Design Arts',
    detail: 'Practical pathways in media, design, and digital creativity',
    tag: 'Growth',
  },
  {
    name: 'Computer Science, Data and Technology',
    detail: 'Digital-first programs for software and technology careers',
    tag: 'Future Ready',
  },
  {
    name: 'Mathematics and Statistics',
    detail: 'Research-oriented study for analytics and quantitative fields',
    tag: 'Research',
  },
  {
    name: 'Science and Architecture',
    detail: 'Applied learning in scientific and built-environment disciplines',
    tag: 'Career Path',
  },
];

export default function ChinaPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in China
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
