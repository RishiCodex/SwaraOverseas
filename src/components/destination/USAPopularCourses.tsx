import { GraduationCap } from 'lucide-react';
import coursesImg from '@/assets/usa-popular-courses.jpg';

const courses = [
  'Artificial Intelligence',
  'Business & Management',
  'Computer Science & Information Technology',
  'Engineering & Technology',
  'Public Health & Healthcare Management',
  'Data Science & Analytics',
];

export default function USAPopularCourses() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <img
                src={coursesImg}
                alt="Popular Courses in USA"
                className="w-full h-80 object-cover"
                loading="lazy"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-8">
              Popular Courses in USA
            </h2>
            <ul className="space-y-4">
              {courses.map((course) => (
                <li key={course} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <GraduationCap className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{course}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
