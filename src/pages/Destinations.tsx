import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import usaImg from '@/assets/countries/usa.jpg';
import ukImg from '@/assets/countries/uk.jpg';
import canadaImg from '@/assets/countries/canada.jpg';
import australiaImg from '@/assets/countries/australia.jpg';
import newZealandImg from '@/assets/countries/new-zealand.png';
import germanyImg from '@/assets/countries/germany.jpg';
import europeImg from '@/assets/countries/europe.jpg';
import irelandImg from '@/assets/countries/ireland.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import singaporeImg from '@/assets/countries/singapore.jpg';
import malaysiaImg from '@/assets/countries/malaysia.png';
import vietnamImg from '@/assets/countries/vietnam.png';
import southKoreaImg from '@/assets/countries/south-korea.png';
import chinaImg from '@/assets/countries/china.png';
import mauritiusImg from '@/assets/countries/mauritius.png';
import thailandImg from '@/assets/countries/thailand.png';
import saudiArabiaImg from '@/assets/countries/saudi-arabia.png';
import japanImg from '@/assets/countries/japan.png';
import indonesiaImg from '@/assets/countries/indonesia.png';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import sriLankaImg from '@/assets/countries/sri-lanka.png';
import { destinations, ASIA_COUNTRY_DETAIL_SLUGS, EUROPE_COUNTRY_DETAIL_SLUGS } from '@/data/destinations';

const countryImages: Record<string, string> = {
  usa: usaImg,
  uk: ukImg,
  canada: canadaImg,
  australia: australiaImg,
  'new-zealand': newZealandImg,
  germany: germanyImg,
  asia: singaporeImg,
  europe: europeImg,
  dubai: dubaiImg,
  singapore: singaporeImg,
  malaysia: malaysiaImg,
  japan: japanImg,
  mauritius: mauritiusImg,
  vietnam: vietnamImg,
  china: chinaImg,
  'south-korea': southKoreaImg,
  indonesia: indonesiaImg,
  'sri-lanka': sriLankaImg,
  'saudi-arabia': saudiArabiaImg,
  kazakhstan: kazakhstanImg,
  thailand: thailandImg,
  france: europeImg,
  netherlands: europeImg,
  sweden: europeImg,
  ireland: irelandImg,
  austria: germanyImg,
  denmark: europeImg,
  finland: europeImg,
  italy: europeImg,
  hungary: europeImg,
  switzerland: europeImg,
  spain: europeImg,
  lithuania: europeImg,
  cyprus: dubaiImg,
  malta: dubaiImg,
  russia: europeImg,
  belgium: europeImg,
  georgia: europeImg,
  monaco: dubaiImg,
  croatia: europeImg,
  latvia: europeImg,
  luxembourg: europeImg,
  greece: dubaiImg,
  turkiye: dubaiImg,
};

export default function Destinations() {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  const visibleDestinations = destinations.filter(
    (dest) => !ASIA_COUNTRY_DETAIL_SLUGS.has(dest.slug) && !EUROPE_COUNTRY_DETAIL_SLUGS.has(dest.slug)
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-hero-gradient py-20 md:py-28">
          <div className="container-custom text-center">
            <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
              Study Destinations
            </span>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Explore All <span className="text-gold">Destinations</span>
            </h1>
            <p className="text-white/80 text-lg max-w-2xl mx-auto">
              Discover world-class education opportunities across the globe. Choose your dream destination and start your journey today.
            </p>
          </div>
        </section>

        {/* All Countries Grid */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {visibleDestinations.map((dest) => (
                <Link
                  key={dest.slug}
                  to={`/destinations/${dest.slug}`}
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="group relative overflow-hidden rounded-2xl bg-card border border-border/50 card-hover"
                >
                  {/* Image */}
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={countryImages[dest.slug]}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                      <h3 className="font-serif text-2xl font-bold text-white drop-shadow-md">
                        {dest.name}
                      </h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                      {dest.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {dest.quickFacts.slice(0, 3).map((fact) => (
                        <span
                          key={fact.label}
                          className="bg-secondary text-muted-foreground text-xs px-3 py-1 rounded-full"
                        >
                          {fact.label}: {fact.value}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center text-primary font-semibold text-sm group-hover:gap-2 transition-all">
                      Explore More
                      <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
