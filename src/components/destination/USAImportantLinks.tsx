import { ExternalLink } from 'lucide-react';

const links = [
  { title: 'Test Scores Required for USA', url: '#' },
  { title: 'Cost of Study in USA for Indian Students', url: '#' },
  { title: 'Free Online Counselling to Study in USA', url: '/book-counseling' },
  { title: 'Masters in USA', url: '#' },
  { title: 'Scholarships to Study in USA', url: '#' },
];

export default function USAImportantLinks() {
  return (
    <section className="py-16 bg-secondary/50">
      <div className="container-custom scroll-reveal">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-8">
            Important Links
          </h2>
          <ul className="space-y-4">
            {links.map((link) => (
              <li key={link.title}>
                <a
                  href={link.url}
                  className="flex items-center gap-3 text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  <ExternalLink className="h-5 w-5 text-accent flex-shrink-0" />
                  {link.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
