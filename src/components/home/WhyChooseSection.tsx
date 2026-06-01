import { CheckCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const reasons = [
  {
    title: '8+ Years of Excellence',
    description: 'Trusted expertise in overseas education with a proven track record of success.',
  },
  {
    title: 'Personalized Guidance',
    description: 'One-on-one counseling tailored to your academic profile, budget, and career goals.',
  },
  {
    title: '150+ University Partners',
    description: 'Direct partnerships with top-ranked universities worldwide for faster admissions.',
  },
  {
    title: '98% Visa Success Rate',
    description: 'Expert documentation and interview preparation for maximum visa approval.',
  },
  {
    title: 'Scholarship Assistance',
    description: 'Dedicated support to help you secure scholarships and financial aid.',
  },
  {
    title: 'End-to-End Support',
    description: 'From application to arrival, we guide you through every step of the journey.',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="scroll-reveal scroll-reveal-left">
            <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Your Success Is Our{' '}
              <span className="text-primary">Mission</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              At Swara Overseas, we don't just process applications – we build futures. 
              Our team of certified counselors and visa experts are committed to making 
              your international education dreams a reality.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {reasons.map((reason, index) => (
                <div 
                  key={reason.title} 
                  className="flex gap-3"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="h-6 w-6 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-foreground">{reason.title}</h4>
                    <p className="text-sm text-muted-foreground">{reason.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link to="/about">
                  Learn More About Us
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/book-counseling">Book Free Session</Link>
              </Button>
            </div>
          </div>

          {/* Image/Visual */}
          <div className="relative scroll-reveal scroll-reveal-right">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=500&fit=crop" 
                alt="Students studying together" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
            </div>
            
            {/* Floating Card */}
            <div className="absolute bottom-4 left-4 sm:-bottom-6 sm:-left-6 bg-white rounded-xl shadow-xl p-4 sm:p-6 max-w-[240px] sm:max-w-xs">
              <div className="flex items-center gap-3 sm:gap-4 mb-2 sm:mb-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                  <span className="text-xl sm:text-2xl font-bold text-gold">A+</span>
                </div>
                <div>
                  <p className="font-bold text-foreground text-xs sm:text-base">Rated Excellent</p>
                  <p className="text-[10px] sm:text-sm text-muted-foreground">by 2500+ students</p>
                </div>
              </div>
              <div className="flex gap-0.5 sm:gap-1">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-gold text-base sm:text-xl">★</span>
                ))}
              </div>
            </div>

            {/* Floating Badge */}
            <div className="absolute top-4 right-4 sm:-top-4 sm:-right-4 bg-primary text-white rounded-full px-4 py-2 sm:px-6 sm:py-3 shadow-lg">
              <span className="font-bold text-xs sm:text-base">1,800+</span>
              <span className="text-[10px] sm:text-sm ml-1">Success Stories</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
