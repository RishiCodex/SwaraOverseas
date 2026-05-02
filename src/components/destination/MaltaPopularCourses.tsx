import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Medicine',
    detail: 'Clinical programs aligned with European healthcare standards',
    tag: 'Healthcare',
  },
  {
    name: 'Business and Management',
    detail: 'High employability across global sectors',
    tag: 'Top Choice',
  },
  {
    name: 'Computer Science and Information Technology',
    detail: 'Strong demand in innovation and tech roles',
    tag: 'In Demand',
  },
  {
    name: 'Tourism and Hospitality',
    detail: 'Careers in travel, events, and premium guest services',
    tag: 'Growth',
  },
  {
    name: 'Entrepreneurship',
    detail: 'Build ventures with EU market access and institutional support',
    tag: 'Startup',
  },
  {
    name: 'Forestry & Fishery',
    detail: 'Environmental sustainability and marine resource management',
    tag: 'Specialized',
  },
  {
    name: 'Education & Teaching',
    detail: 'Well-structured pathways for classroom and training careers',
    tag: 'Career Path',
  },
  {
    name: 'Social & Behavioral Sciences',
    detail: 'Research-focused programs with practical exposure',
    tag: 'Research',
  },
  {
    name: 'Transport & Logistics',
    detail: 'Supply chain and mobility careers linked to European trade routes',
    tag: 'Logistics',
  },
];

export default function MaltaPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in Malta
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
      </div>
    </section>
  );
}
