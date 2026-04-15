import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Facebook, 
  Instagram, 
  Twitter, 
  Linkedin,
  Youtube,
  ArrowRight
} from 'lucide-react';
import swaraLogo from '@/assets/swara-logo-new.webp';

const quickLinks = [
  { name: 'About Us', path: '/about' },
  { name: 'Our Services', path: '/services' },
  { name: 'Success Stories', path: '/testimonials' },
  { name: 'Apply Online', path: '/apply' },
  { name: 'Book Counseling', path: '/book-counseling' },
  { name: 'Contact Us', path: '/contact' },
];

const destinations = [
  { name: 'Study in USA', path: '/destinations/usa' },
  { name: 'Study in UK', path: '/destinations/uk' },
  { name: 'Study in Canada', path: '/destinations/canada' },
  { name: 'Study in Australia', path: '/destinations/australia' },
  { name: 'Study in Germany', path: '/destinations/germany' },
  { name: 'Study in Europe', path: '/destinations/europe' },
];

const services = [
  { name: 'Study Abroad Counseling', path: '/services#counseling' },
  { name: 'Visa Guidance', path: '/services#visa' },
  { name: 'IELTS/TOEFL Coaching', path: '/services#coaching' },
  { name: 'Immigration Services', path: '/services#immigration' },
  { name: 'Scholarship Guidance', path: '/services#scholarship' },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center mb-6">
              <img src={swaraLogo} alt="Swara Overseas Logo" className="h-20 w-auto" />
            </Link>
            <p className="text-white/70 mb-6 leading-relaxed">
              Swara Overseas is a leading overseas education consultancy helping students achieve their dreams of studying abroad. With years of experience and a dedicated team, we provide comprehensive guidance for your international education journey.
            </p>
            <div className="space-y-3">
              <a href="tel:+919099073700" className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors">
                <Phone className="h-5 w-5" />
                +91 90990 73700
              </a>
              <a href="mailto:info@swaraoverseas.com" className="flex items-center gap-3 text-white/70 hover:text-gold transition-colors">
                <Mail className="h-5 w-5" />
                info@swaraoverseas.com
              </a>
              <div className="flex items-start gap-3 text-white/70">
                <MapPin className="h-5 w-5 shrink-0 mt-1" />
                <span>A-372, Fortune Landmark, 3rd Floor, Above Haldiram's, Via Road GIDC, Vapi - 396195</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-gold">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-gold transition-colors flex items-center gap-2"
                  >
                    <ArrowRight className="h-3 w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-gold">Destinations</h4>
            <ul className="space-y-3">
              {destinations.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-gold transition-colors flex items-center gap-2"
                  >
                    <ArrowRight className="h-3 w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg font-bold mb-6 text-gold">Our Services</h4>
            <ul className="space-y-3">
              {services.map((link) => (
                <li key={link.name}>
                  <Link 
                    to={link.path} 
                    className="text-white/70 hover:text-gold transition-colors flex items-center gap-2"
                  >
                    <ArrowRight className="h-3 w-3" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Social Links & Copyright */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Swara Overseas. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a
              href="https://www.instagram.com/swaraoverseas?igsh=MWZ2Y2dmNzJtcG81aw=="
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold transition-colors">
              <Youtube className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
