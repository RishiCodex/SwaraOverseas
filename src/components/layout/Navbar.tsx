import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail } from 'lucide-react';
import swaraLogo from '@/assets/swara-logo-new.webp';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger } from
'@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import EnquiryPopup from '@/components/common/EnquiryPopup';

const countries = [
{ name: 'USA', flag: '🇺🇸', path: '/destinations/usa' },
{ name: 'United Kingdom', flag: '🇬🇧', path: '/destinations/uk' },
{ name: 'Canada', flag: '🇨🇦', path: '/destinations/canada' },
{ name: 'Australia', flag: '🇦🇺', path: '/destinations/australia' },
{ name: 'New Zealand', flag: '🇳🇿', path: '/destinations/new-zealand' },
{ name: 'Asia', flag: '🌏', path: '/destinations/asia' },
{ name: 'Europe', flag: '🇪🇺', path: '/destinations/europe' },
{ name: 'Dubai', flag: '🇦🇪', path: '/destinations/dubai' },
{ name: 'Singapore', flag: '🇸🇬', path: '/destinations/singapore' }];





export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const location = useLocation();
  const POPUP_FLAG = 'showEnquiryPopup';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavInteraction = () => {
    sessionStorage.setItem(POPUP_FLAG, '1');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const shouldOpenFromNav = sessionStorage.getItem(POPUP_FLAG) === '1';
    if (shouldOpenFromNav) {
      const timer = window.setTimeout(() => {
        setIsEnquiryOpen(true);
      }, 3000);
      sessionStorage.removeItem(POPUP_FLAG);
      return () => window.clearTimeout(timer);
    }

    if (location.pathname === '/') {
      const timer = window.setTimeout(() => {
        setIsEnquiryOpen(true);
      }, 3000);
      return () => window.clearTimeout(timer);
    }
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <a href="tel:+919099073700" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone className="h-4 w-4" />
              +91 90990 73700
            </a>
            <a href="mailto:info@swaraoverseas.com" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail className="h-4 w-4" />
              info@swaraoverseas.com
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span>Mon - Sat: 10:00 AM - 6:00 PM</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav
        className={cn(
          'sticky top-0 z-50 transition-all duration-300',
          isScrolled ?
          'bg-white/95 backdrop-blur-md shadow-lg' :
          'bg-white'
        )}>

        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center" onClick={() => { handleNavInteraction(); scrollToTop(); }}>
              <img src={swaraLogo} alt="Swara Overseas Logo" className="h-16 w-auto" />
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              <Link
                to="/"
                onClick={() => { handleNavInteraction(); scrollToTop(); }}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/') ? 'text-primary bg-primary/5' : 'text-foreground hover:text-primary hover:bg-primary/5'
                )}>

                Home
              </Link>

              <Link
                to="/about"
                onClick={() => { handleNavInteraction(); scrollToTop(); }}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/about') ? 'text-primary bg-primary/5' : 'text-foreground hover:text-primary hover:bg-primary/5'
                )}>

                About Us
              </Link>

              <Link
                to="/services"
                onClick={() => { handleNavInteraction(); scrollToTop(); }}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/services') ? 'text-primary bg-primary/5' : 'text-foreground hover:text-primary hover:bg-primary/5'
                )}>
                Services
              </Link>

              <DropdownMenu>
                <DropdownMenuTrigger className="px-4 py-2 rounded-lg font-medium transition-colors text-foreground hover:text-primary hover:bg-primary/5 flex items-center gap-1">
                  Destinations <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-48 bg-white border shadow-lg z-[100]">
                  {countries.map((country) =>
                  <DropdownMenuItem key={country.name} asChild>
                      <Link to={country.path} className="cursor-pointer flex items-center gap-2" onClick={() => { handleNavInteraction(); scrollToTop(); }}>
                        <span>{country.flag}</span> {country.name}
                      </Link>
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>

              









              <Link
                to="/contact"
                onClick={() => { handleNavInteraction(); scrollToTop(); }}
                className={cn(
                  'px-4 py-2 rounded-lg font-medium transition-colors',
                  isActive('/contact') ? 'text-primary bg-primary/5' : 'text-foreground hover:text-primary hover:bg-primary/5'
                )}>

                Contact
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link to="/book-counseling" onClick={() => { handleNavInteraction(); scrollToTop(); }}>Free Counseling</Link>
              </Button>
              <Button variant="gold" asChild>
                <Link to="/apply" onClick={() => { handleNavInteraction(); scrollToTop(); }}>Apply Now</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

              {isMobileMenuOpen ?
              <X className="h-6 w-6 text-foreground" /> :

              <Menu className="h-6 w-6 text-foreground" />
              }
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen &&
        <div className="lg:hidden bg-white border-t shadow-lg animate-fade-in">
            <div className="container-custom py-4 space-y-2">
              <Link
              to="/"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                Home
              </Link>
              <Link
              to="/about"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                About Us
              </Link>
              <Link
              to="/services"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                Services
              </Link>
              <div className="px-4 py-2">
                <span className="text-sm font-semibold text-muted-foreground">Destinations</span>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {countries.map((country) =>
                <Link
                  key={country.name}
                  to={country.path}
                  className="px-3 py-2 rounded-lg text-sm hover:bg-primary/5 hover:text-primary transition-colors"
                  onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                      {country.name}
                    </Link>
                )}
                </div>
              </div>
              <Link
              to="/testimonials"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                Success Stories
              </Link>
              <Link
              to="/contact"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                Contact
              </Link>
              <div className="pt-4 flex flex-col gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/book-counseling" onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>
                    Free Counseling
                  </Link>
                </Button>
                <Button variant="gold" className="w-full" asChild>
                  <Link to="/apply" onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>
                    Apply Now
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        }
      </nav>
      <EnquiryPopup open={isEnquiryOpen} onOpenChange={setIsEnquiryOpen} />
    </>);

}