import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CTASection() {
  return (
    <section className="py-20 bg-hero-gradient relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gold/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Start Your{' '}
            <span className="text-gold">Global Journey?</span>
          </h2>
          <p className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Take the first step towards your international education dream. 
            Book a free counseling session with our experts today and discover 
            the opportunities waiting for you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button variant="gold" size="xl" asChild>
              <Link to="/book-counseling">
                Book Free Counseling
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button variant="hero-outline" size="xl" asChild>
              <Link to="/apply">
                Apply Now
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-8">
            <a 
              href="tel:+919099073700" 
              className="flex items-center gap-3 text-white hover:text-gold transition-colors"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <Phone className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="text-sm text-white/60">Call Us</p>
                <p className="font-semibold">+91 90990 73700</p>
              </div>
            </a>
            <a 
              href="https://wa.me/919099073700" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-white hover:text-green-400 transition-colors"
            >
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center">
                <MessageCircle className="h-6 w-6" />
              </div>
              <div className="text-left">
                <p className="text-sm text-white/60">WhatsApp</p>
                <p className="font-semibold">Chat Now</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
