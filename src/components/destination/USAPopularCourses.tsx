import { Star } from 'lucide-react';

const courses = [
  {
    name: 'Applied Sciences',
    detail: 'Strong practical pathways across lab, industry, and innovation-driven roles',
    tag: 'Top Choice',
  },
  {
    name: 'Business & Management',
    detail: 'High employability across global sectors and leadership positions',
    tag: 'In Demand',
  },
  {
    name: 'Computer Science & Information Technology',
    detail: 'Future-focused programs in software, data, AI, and digital systems',
    tag: 'Future Ready',
  },
  {
    name: 'Engineering & Technology',
    detail: 'Industry-aligned training with strong internship and research opportunities',
    tag: 'Career Path',
  },
  {
    name: 'Public Health & Healthcare Administration',
    detail: 'Programs built for healthcare systems, policy, and community impact',
    tag: 'Growth',
  },
  {
    name: 'Architecture & Construction Management',
    detail: 'Career-focused programs in design, planning, and built environments',
    tag: 'Specialized',
  },
];

export default function USAPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in USA
              </h2>
              <p className="text-muted-foreground mt-2">
                Industry-aligned programs with strong career outcomes
              </p>
            </div>
            <div className="space-y-3">
              {courses.map((course) => (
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
      </div>
    </section>
  );
}
