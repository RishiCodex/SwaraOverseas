import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import usaImg from '@/assets/countries/usa.jpg';
import ukImg from '@/assets/countries/uk.jpg';
import canadaImg from '@/assets/countries/canada.jpg';
import australiaImg from '@/assets/countries/australia.jpg';
import europeImg from '@/assets/countries/europe.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import singaporeImg from '@/assets/countries/singapore.jpg';

const countries = [
  {
    name: 'USA',
    flag: '🇺🇸',
    universities: '4,000+',
    students: '1M+',
    popular: ['MIT', 'Harvard', 'Stanford'],
    path: '/destinations/usa',
    image: usaImg,
  },
  {
    name: 'United Kingdom',
    flag: '🇬🇧',
    universities: '160+',
    students: '600K+',
    popular: ['Oxford', 'Cambridge', 'Imperial'],
    path: '/destinations/uk',
    image: ukImg,
  },
  {
    name: 'Canada',
    flag: '🇨🇦',
    universities: '100+',
    students: '800K+',
    popular: ['Toronto', 'UBC', 'McGill'],
    path: '/destinations/canada',
    image: canadaImg,
  },
  {
    name: 'Australia',
    flag: '🇦🇺',
    universities: '40+',
    students: '700K+',
    popular: ['Melbourne', 'Sydney', 'ANU'],
    path: '/destinations/australia',
    image: australiaImg,
  },
  {
    name: 'New Zealand',
    flag: '🇳🇿',
    universities: '8+',
    students: '120K+',
    popular: ['Auckland', 'Otago', 'Victoria'],
    path: '/destinations/new-zealand',
    image: australiaImg,
  },
  {
    name: 'Asia',
    flag: '🌏',
    universities: '2,000+',
    students: '3M+',
    popular: ['Singapore', 'Malaysia', 'Japan'],
    path: '/destinations/asia',
    image: singaporeImg,
  },
 
  {
    name: 'Europe',
    flag: '🇪🇺',
    universities: '5,000+',
    students: '1.5M+',
    popular: ['France', 'Netherlands', 'Ireland'],
    path: '/destinations/europe',
    image: europeImg,
  },
  {
    name: 'Dubai',
    flag: '🇦🇪',
    universities: '60+',
    students: '80K+',
    popular: ['UOWD', 'Heriot-Watt', 'Amity'],
    path: '/destinations/dubai',
    image: dubaiImg,
  },
  {
    name: 'Singapore',
    flag: '🇸🇬',
    universities: '30+',
    students: '85K+',
    popular: ['NUS', 'NTU', 'SMU'],
    path: '/destinations/singapore',
    image: singaporeImg,
  },
];

export default function CountriesSection() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
            Popular Destinations
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Explore Your{' '}
            <span className="text-primary">Dream Destinations</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Discover world-class education opportunities in top study destinations 
            with the best universities, post-study work options, and quality of life.
          </p>
        </div>

        {/* Countries Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map((country, index) => (
            <Link
              key={country.name}
              to={country.path}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 card-hover"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Country Image */}
              <div className="relative h-44 overflow-hidden">
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <span className="text-3xl">{country.flag}</span>
                  <h3 className="font-serif text-xl font-bold text-white">
                    {country.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-3 mb-3 text-sm">
                  <span className="bg-secondary px-3 py-1 rounded-full text-muted-foreground">
                    {country.universities} Unis
                  </span>
                  <span className="bg-secondary px-3 py-1 rounded-full text-muted-foreground">
                    {country.students} Students
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2">Top Universities:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {country.popular.map((uni) => (
                      <span 
                        key={uni} 
                        className="bg-primary/10 text-primary text-xs px-2.5 py-0.5 rounded-full font-medium"
                      >
                        {uni}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                  Explore More
                  <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link to="/destinations">
              View All Destinations
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
