import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { destinations } from '@/data/destinations';
import { GraduationCap, DollarSign, Clock, Briefcase, FileText, ChevronRight, Star, Globe, BookOpen, Plane } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import NotFound from './NotFound';

import usaImg from '@/assets/countries/usa.jpg';
import USACostTable from '@/components/destination/USACostTable';
import USACareersInsights from '@/components/destination/USACareersInsights';
import USAPopularCourses from '@/components/destination/USAPopularCourses';
import USAImportantLinks from '@/components/destination/USAImportantLinks';
import EuropeCountries, { europeCountries } from '@/components/destination/EuropeCountries';
import AsiaCountries, { asiaCountries } from '@/components/destination/AsiaCountries';
import ukImg from '@/assets/countries/uk.jpg';
import canadaImg from '@/assets/countries/canada.jpg';
import australiaImg from '@/assets/countries/australia.jpg';
import germanyImg from '@/assets/countries/germany.jpg';
import europeImg from '@/assets/countries/europe.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import singaporeImg from '@/assets/countries/singapore.jpg';

const countryImages: Record<string, string> = {
  usa: usaImg,
  uk: ukImg,
  canada: canadaImg,
  australia: australiaImg,
  'new-zealand': australiaImg,
  germany: germanyImg,
  asia: singaporeImg,
  europe: europeImg,
  dubai: dubaiImg,
  singapore: singaporeImg,
};

export default function Destination() {
  const { country } = useParams<{ country: string }>();
  const destination = destinations.find((d) => d.slug === country);
  const [selectedEuropeCountry, setSelectedEuropeCountry] = useState('');
  const [selectedAsiaCountry, setSelectedAsiaCountry] = useState('');
  useScrollReveal();

  if (!destination) return <NotFound />;

  const getEuropeCountryId = (name: string) =>
    `europe-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const handleEuropeSearch = () => {
    if (!selectedEuropeCountry) return;
    const countryElement = document.getElementById(getEuropeCountryId(selectedEuropeCountry));
    if (countryElement) {
      countryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getAsiaCountryId = (name: string) =>
    `asia-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const handleAsiaSearch = () => {
    if (!selectedAsiaCountry) return;
    const countryElement = document.getElementById(getAsiaCountryId(selectedAsiaCountry));
    if (countryElement) {
      countryElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero */}
        {destination.slug === 'europe' ? (
          <section className="relative overflow-hidden bg-hero-gradient pt-20 pb-28 md:pt-24 md:pb-32">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[140%] rounded-[50%] bg-background" />
              <Globe className="absolute top-20 right-[20%] h-64 w-64 text-white/10" />
            </div>
            <div className="container-custom relative z-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="text-white">
                  <p className="text-sm text-white/80 mb-4">
                    Home <span className="mx-2">•</span> Study Destinations
                  </p>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Study in Europe</h1>
                  <p className="text-white/85 text-lg mb-8 max-w-xl">
                    Discover everything you need to know as a citizen from in or outside Europe to plan and complete studies on the continent.
                  </p>
                  <Button variant="gold" size="lg" asChild>
                    <Link to="/book-counseling">Get Free Expert Assistance</Link>
                  </Button>
                </div>
                <div className="relative hidden md:flex items-center justify-center min-h-[260px]">
                  <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/30" />
                  <div className="absolute h-52 w-52 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
                  <div className="absolute top-8 left-16 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇩🇪</div>
                  <div className="absolute top-14 right-10 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇸🇪</div>
                  <div className="absolute bottom-10 right-16 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇫🇷</div>
                  <Plane className="absolute bottom-8 left-20 h-5 w-5 text-white/80 rotate-[-20deg]" />
                </div>
              </div>

              <div className="relative z-20 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md shadow-xl p-5 md:p-6">
                <h3 className="text-2xl font-serif font-bold text-white text-center mb-5">Search your Study Destination</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={selectedEuropeCountry}
                    onChange={(e) => setSelectedEuropeCountry(e.target.value)}
                    className="h-12 rounded-md border border-white/30 bg-white/15 px-3 text-white w-full focus:outline-none focus:ring-2 focus:ring-white/40"
                  >
                    <option value="" className="bg-primary text-white">Select Country</option>
                    {europeCountries.map((europeCountry) => (
                      <option key={europeCountry.name} value={europeCountry.name} className="bg-primary text-white">
                        {europeCountry.name}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    onClick={handleEuropeSearch}
                    className="h-12 px-8 bg-white text-primary hover:bg-white/90"
                    disabled={!selectedEuropeCountry}
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : destination.slug === 'asia' ? (
          <section className="relative overflow-hidden bg-hero-gradient pt-20 pb-28 md:pt-24 md:pb-32">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[140%] rounded-[50%] bg-background" />
              <Globe className="absolute top-20 right-[20%] h-64 w-64 text-white/10" />
            </div>
            <div className="container-custom relative z-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="text-white">
                  <p className="text-sm text-white/80 mb-4">
                    Home <span className="mx-2">•</span> Study Destinations
                  </p>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Study in Asia</h1>
                  <p className="text-white/85 text-lg mb-8 max-w-xl">
                    Learn about study abroad in Asia. Asian universities combine rich traditions with high-tech facilities and unique research opportunities.
                  </p>
                  <Button variant="gold" size="lg" asChild>
                    <Link to="/book-counseling">Get Free Expert Assistance</Link>
                  </Button>
                </div>
                <div className="relative hidden md:flex items-center justify-center min-h-[260px]">
                  <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/30" />
                  <div className="absolute h-52 w-52 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
                  <div className="absolute top-8 left-16 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇸🇬</div>
                  <div className="absolute top-14 right-10 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇦🇪</div>
                  <div className="absolute bottom-10 right-16 h-14 w-14 rounded-full bg-white text-2xl flex items-center justify-center shadow-md">🇲🇾</div>
                  <Plane className="absolute bottom-8 left-20 h-5 w-5 text-white/80 rotate-[-20deg]" />
                </div>
              </div>

              <div className="relative z-20 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md shadow-xl p-5 md:p-6">
                <h3 className="text-2xl font-serif font-bold text-white text-center mb-5">Search your Study Destination</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={selectedAsiaCountry}
                    onChange={(e) => setSelectedAsiaCountry(e.target.value)}
                    className="h-12 rounded-md border border-white/30 bg-white/15 px-3 text-white w-full focus:outline-none focus:ring-2 focus:ring-white/40"
                  >
                    <option value="" className="bg-primary text-white">Select Country</option>
                    {asiaCountries.map((asiaCountry) => (
                      <option key={asiaCountry.name} value={asiaCountry.name} className="bg-primary text-white">
                        {asiaCountry.name}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    onClick={handleAsiaSearch}
                    className="h-12 px-8 bg-white text-primary hover:bg-white/90"
                    disabled={!selectedAsiaCountry}
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <section className="relative overflow-hidden py-24 md:py-32">
            <div className="absolute inset-0">
              <img
                src={countryImages[destination.slug]}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/75" />
            </div>
            <div className="container-custom relative z-10 text-center">
              <span className="text-6xl md:text-8xl mb-6 block">{destination.flag}</span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Study in {destination.name}
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-medium mb-8">
                {destination.heroTagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="lg" asChild>
                  <Link to="/apply">Apply Now <ChevronRight className="h-5 w-5" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                  <Link to="/book-counseling">Free Counseling</Link>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* About the Country */}
        <section className="section-padding bg-background">
          <div className="container-custom scroll-reveal">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                About the Destination
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                Why Study in {destination.name}?
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                {destination.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {destination.whyStudy.map((reason, index) => (
                <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border card-hover">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <Star className="h-5 w-5 text-accent" />
                  </div>
                  <p className="text-foreground font-medium">{reason}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quick Facts */}
        <section className="py-16 bg-secondary/50">
          <div className="container-custom scroll-reveal">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
              Quick Facts
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {destination.quickFacts.map((fact, index) => {
                const icons = [Globe, DollarSign, DollarSign, Clock, Briefcase, Briefcase];
                const Icon = icons[index] || Globe;
                return (
                  <div key={index} className="text-center p-6 bg-card rounded-2xl border border-border">
                    <Icon className="h-6 w-6 text-primary mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">{fact.label}</p>
                    <p className="font-semibold text-foreground text-sm">{fact.value}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* USA-specific sections */}
        {destination.slug === 'usa' && (
          <>
            <USACostTable />
            <USACareersInsights />
          </>
        )}

        {/* Europe-specific sections */}
        {destination.slug === 'europe' && (
          <EuropeCountries />
        )}

        {/* Asia-specific sections */}
        {destination.slug === 'asia' && (
          <AsiaCountries />
        )}

        {/* Top Universities */}
        <section className="section-padding bg-background">
          <div className="container-custom scroll-reveal">
            <div className="text-center mb-16">
              <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                Top Universities
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                Best Universities in {destination.name}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {destination.universities.map((uni, index) => (
                <div key={index} className="bg-card border border-border rounded-2xl overflow-hidden card-hover group">
                  <div className="bg-primary/5 p-6 border-b border-border">
                    <div className="flex items-start justify-between mb-3">
                      <GraduationCap className="h-8 w-8 text-primary" />
                      <span className="text-xs font-bold bg-accent/10 text-accent px-3 py-1 rounded-full">
                        {uni.ranking}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                      {uni.name}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-muted-foreground text-sm mb-4">{uni.description}</p>
                    <div>
                      <p className="text-xs font-semibold text-foreground mb-2 uppercase tracking-wider">Popular Programs</p>
                      <div className="flex flex-wrap gap-2">
                        {uni.programs.map((program) => (
                          <span key={program} className="text-xs bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
                            {program}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Visa Information */}
        <section className="py-16 bg-secondary/50">
          <div className="container-custom scroll-reveal">
            <div className="max-w-4xl mx-auto">
              <div className="bg-card border border-border rounded-2xl p-8 md:p-12">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                    <FileText className="h-7 w-7 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">Visa Information</h2>
                    <p className="text-muted-foreground text-sm">Everything you need to know</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">{destination.visaInfo}</p>
                <div className="flex items-center gap-3 p-4 bg-accent/5 rounded-xl border border-accent/20">
                  <BookOpen className="h-5 w-5 text-accent flex-shrink-0" />
                  <p className="text-sm text-foreground">
                    <strong>Estimated Total Cost:</strong> {destination.costRange} per year (tuition + living)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* USA-specific: Popular Courses & Important Links */}
        {destination.slug === 'usa' && (
          <>
            <USAPopularCourses />
            <USAImportantLinks />
          </>
        )}

        {/* CTA */}
        <section className="bg-hero-gradient py-20">
          <div className="container-custom text-center scroll-reveal">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Study in {destination.name}?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Let our expert counselors guide you through the entire process — from university selection to visa approval.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/apply">Start Your Application</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                <Link to="/book-counseling">Book Free Counseling</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
