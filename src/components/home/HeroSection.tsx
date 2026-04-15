import { Link } from 'react-router-dom';
import { Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroStudent from '@/assets/hero-student.png';

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-background overflow-hidden">
      <div className="container-custom relative z-10 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-muted-foreground text-lg mb-4 animate-fade-in">
              Discover the possibility . . .
            </p>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Start your Journey{' '}
              <br />
              to <span className="text-gold">STUDY ABROAD</span> at your dream destination
            </h1>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              We are available to Consult on taking your Higher Education to
              the next level <span className="text-gold font-medium">wherever, whenever & however</span> it helps.
            </p>

            <div className="flex items-center gap-4 mb-8 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <a
                href="tel:+919099073700"
                className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-blue hover:opacity-90 transition-opacity"
              >
                <Phone className="h-6 w-6" />
              </a>

              <Button size="lg" className="uppercase tracking-wider font-semibold" asChild>
                <Link to="/book-counseling">
                  Book Free Consultation
                </Link>
              </Button>
            </div>

            <a
              href="https://wa.me/919099073700"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-14 h-14 bg-emerald-500 rounded-full items-center justify-center text-primary-foreground shadow-lg hover:bg-emerald-600 transition-colors animate-fade-in"
              style={{ animationDelay: '0.4s' }}
            >
              <MessageCircle className="h-6 w-6" />
            </a>
          </div>

          {/* Right Side - Student Image with Floating Cards */}
          <div className="relative hidden lg:block">
            <img
              src={heroStudent}
              alt="Student holding books"
              className="w-full max-w-lg mx-auto relative z-10"
              width={800}
              height={1024}
            />


          </div>
        </div>
      </div>
    </section>
  );
}
