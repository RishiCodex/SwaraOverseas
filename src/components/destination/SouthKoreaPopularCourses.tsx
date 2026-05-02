import { Star } from 'lucide-react';

const popularCourses = [
  {
    name: 'Engineering',
    detail: 'Strong pathways in industrial, manufacturing, and applied sectors',
    tag: 'In Demand',
  },
  {
    name: 'Computer Engineering',
    detail: 'Career-focused learning for software and hardware innovation roles',
    tag: 'Future Ready',
  },
  {
    name: 'Biomedical Engineering',
    detail: 'Interdisciplinary programs connecting healthcare and technology',
    tag: 'Growth',
  },
  {
    name: 'Electrical engineering',
    detail: 'Technical training for electronics, power, and automation careers',
    tag: 'Career Path',
  },
  {
    name: 'Telecommunications',
    detail: 'Industry-aligned study in communication networks and systems',
    tag: 'Specialized',
  },
  {
    name: 'Information Technology',
    detail: 'Digital-first programs with high employability in global markets',
    tag: 'Top Choice',
  },
  {
    name: 'Research and Development',
    detail: 'Research-focused tracks with practical innovation exposure',
    tag: 'Research',
  },
  {
    name: 'Teaching',
    detail: 'Well-structured pathways for academic and training careers',
    tag: 'Academic',
  },
  {
    name: 'Business',
    detail: 'Management-oriented learning for international business environments',
    tag: 'Global Scope',
  },
];

export default function SouthKoreaPopularCourses() {
  return (
    <section className="bg-background pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="max-w-3xl mx-auto">
          <div>
            <div className="mb-5 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
                Popular Courses in South Korea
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
