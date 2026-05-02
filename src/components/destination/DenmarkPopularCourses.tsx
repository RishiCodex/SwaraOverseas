import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Environmental Science',
    detail: 'High-impact programs for climate and sustainability challenges',
    tag: 'Top Choice',
  },
  {
    name: 'Life Sciences',
    detail: 'Strong pathways in biotech, health, and applied research',
    tag: 'In Demand',
  },
  {
    name: 'Social Sciences',
    detail: 'Policy-focused education with global social perspective',
    tag: 'Career Path',
  },
  {
    name: 'Business Administration',
    detail: 'Industry-aligned learning for international business careers',
    tag: 'Top Choice',
  },
  {
    name: 'Engineering',
    detail: 'Innovation-led programs with practical technical exposure',
    tag: 'Research',
  },
  {
    name: 'Agriculture & Environment',
    detail: 'Future-ready studies in sustainable systems and ecology',
    tag: 'Green',
  },
  {
    name: 'Architecture',
    detail: 'Design-driven curriculum with urban and built-environment focus',
    tag: 'Creative',
  },
  {
    name: 'Design & Visual Arts',
    detail: 'Creative programs with international portfolio opportunities',
    tag: 'Creative',
  },
];

export default function DenmarkPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div className="mb-5 text-center">
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              Popular Courses in Denmark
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
