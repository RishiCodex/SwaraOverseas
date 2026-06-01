import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Phone, Mail, Globe, Search } from 'lucide-react';
import swaraLogo from '@/assets/swara-logo-new.webp';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import EnquiryPopup from '@/components/common/EnquiryPopup';
import { destinations } from '@/data/destinations';

/** All destination detail pages (excludes Asia/Europe hub-only entries), A–Z for the mobile menu. */
const MOBILE_DESTINATION_LINKS = destinations
  .filter((d) => d.slug !== 'asia' && d.slug !== 'europe' && d.universities.length > 0)
  .map((d) => ({ name: d.name, slug: d.slug, flag: d.flag }))
  .sort((a, b) => a.name.localeCompare(b.name));

type DestinationNavItem = {
  name: string;
  path: string;
  /** ISO 3166-1 alpha-2 for flag images; null for multi-region entries */
  flagCode: string | null;
};

const countries: DestinationNavItem[] = [
  { name: 'USA', path: '/destinations/usa', flagCode: 'us' },
  { name: 'United Kingdom', path: '/destinations/uk', flagCode: 'gb' },
  { name: 'Canada', path: '/destinations/canada', flagCode: 'ca' },
  { name: 'Australia', path: '/destinations/australia', flagCode: 'au' },
  { name: 'New Zealand', path: '/destinations/new-zealand', flagCode: 'nz' },
  { name: 'Asia', path: '/destinations/asia', flagCode: null },
  { name: 'Europe', path: '/destinations/europe', flagCode: 'eu' },
];

function DestinationFlag({ flagCode, label }: { flagCode: string | null; label: string }) {
  if (!flagCode) {
    return <Globe className="h-[18px] w-[18px] shrink-0 text-primary" aria-hidden />;
  }
  return (
    <img
      src={`https://flagcdn.com/24x18/${flagCode}.png`}
      srcSet={`https://flagcdn.com/48x36/${flagCode}.png 2x`}
      alt={`${label} flag`}
      width={24}
      height={18}
      className="shrink-0 rounded-sm object-cover shadow-sm ring-1 ring-black/10"
      loading="lazy"
      decoding="async"
    />
  );
}





export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileDestinationsOpen, setMobileDestinationsOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const destinationsButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (destinationsButtonRef.current) {
      destinationsButtonRef.current.setAttribute(
        'aria-expanded',
        mobileDestinationsOpen ? 'true' : 'false'
      );
    }
  }, [mobileDestinationsOpen]);
  const location = useLocation();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavInteraction = () => {
    // No-op: previously set sessionStorage flag for navigation popups
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) setMobileDestinationsOpen(false);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (location.pathname === '/') {
      const hasShown = localStorage.getItem('enquiryPopupShown') === 'true';
      if (!hasShown) {
        const timer = window.setTimeout(() => {
          setIsEnquiryOpen(true);
          localStorage.setItem('enquiryPopupShown', 'true');
        }, 3000);
        return () => window.clearTimeout(timer);
      }
    }
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 hidden md:block">
        <div className="container-custom flex justify-between items-center text-sm">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0" />
              <span className="flex items-center gap-2 flex-wrap text-sm font-medium font-sans tabular-nums leading-none text-primary-foreground">
                <a
                  href="tel:+919099073700"
                  className="text-inherit no-underline hover:text-gold transition-colors"
                >
                  +91 90990 73700
                </a>
                <span className="text-inherit select-none opacity-90" aria-hidden>
                  ·
                </span>
                <a
                  href="tel:+919227027995"
                  className="text-inherit no-underline hover:text-gold transition-colors"
                >
                  +91 92270 27995
                </a>
              </span>
            </div>
            <a href="mailto:info@swaraoverseas.in" className="flex items-center gap-2 hover:text-gold transition-colors">
              <Mail className="h-4 w-4" />
              info@swaraoverseas.in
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
          'fixed left-0 right-0 z-50 transition-all duration-300',
          isScrolled ?
          'top-0 bg-white/95 backdrop-blur-md shadow-lg border-b border-border/10' :
          'top-0 md:top-9 bg-white border-b border-border/40'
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
                <DropdownMenuContent className="w-52 bg-white border shadow-lg z-[100]">
                  {countries.map((country) =>
                  <DropdownMenuItem key={country.name} asChild>
                      <Link to={country.path} className="cursor-pointer flex items-center gap-2" onClick={() => { handleNavInteraction(); scrollToTop(); }}>
                        <DestinationFlag flagCode={country.flagCode} label={country.name} />
                        <span>{country.name}</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator className="my-1 border-t border-border" />
                  <DropdownMenuItem asChild>
                    <Link to="/universities?country=all" className="cursor-pointer flex items-center gap-2 text-primary font-semibold hover:text-primary-hover" onClick={() => { handleNavInteraction(); scrollToTop(); }}>
                      <Search className="h-4 w-4 shrink-0" />
                      <span>Search Universities</span>
                    </Link>
                  </DropdownMenuItem>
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

              <Link
                to="/mbbs"
                onClick={() => { handleNavInteraction(); scrollToTop(); }}
                className="ml-2 px-4 py-2 rounded-lg font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground"
              >
                MBBS
              </Link>
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <Button variant="outline" asChild>
                <Link to="/book-counseling" onClick={() => { handleNavInteraction(); scrollToTop(); }}>Book Free Counselling</Link>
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
        <div className="lg:hidden bg-white border-t shadow-lg animate-fade-in max-h-[calc(100vh-80px)] overflow-y-auto">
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
              <div className="px-4 py-1">
                <button
                  ref={destinationsButtonRef}
                  type="button"
                  className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-medium text-foreground transition-colors hover:bg-primary/5 hover:text-primary"
                  onClick={() => setMobileDestinationsOpen((open) => !open)}
                  aria-controls="mobile-destinations-panel"
                >
                  <span>Destinations</span>
                  <ChevronDown
                    className={cn(
                      'h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-200',
                      mobileDestinationsOpen && 'rotate-180'
                    )}
                  />
                </button>
                {mobileDestinationsOpen ? (
                  <div
                    id="mobile-destinations-panel"
                    className="mt-1 max-h-[min(70vh,520px)] overflow-y-auto overscroll-contain rounded-xl border border-border bg-secondary/25 px-1 py-1 shadow-inner"
                  >
                    {MOBILE_DESTINATION_LINKS.map((dest) => (
                      <Link
                        key={dest.slug}
                        to={`/destinations/${dest.slug}`}
                        className="flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors hover:bg-primary/10 hover:text-primary"
                        onClick={() => {
                          handleNavInteraction();
                          setIsMobileMenuOpen(false);
                          setMobileDestinationsOpen(false);
                          scrollToTop();
                        }}
                      >
                        <span className="text-[1.35rem] leading-none" aria-hidden>
                          {dest.flag}
                        </span>
                        <span className="min-w-0 flex-1 leading-snug">{dest.name}</span>
                      </Link>
                    ))}
                    <Link
                      to="/universities?country=all"
                      className="flex items-start gap-3 border-t border-border/50 rounded-lg px-3 py-2.5 text-sm font-semibold text-primary transition-colors hover:bg-primary/10 hover:text-primary"
                      onClick={() => {
                        handleNavInteraction();
                        setIsMobileMenuOpen(false);
                        setMobileDestinationsOpen(false);
                        scrollToTop();
                      }}
                    >
                      <Search className="h-5 w-5 shrink-0 text-primary" />
                      <span className="min-w-0 flex-1 leading-snug">Search Universities</span>
                    </Link>
                  </div>
                ) : null}
              </div>

              <Link
              to="/contact"
              className="block px-4 py-3 rounded-lg font-medium hover:bg-primary/5 hover:text-primary transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>

                Contact
              </Link>
              <Link
              to="/mbbs"
              className="block px-4 py-3 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}
              >
                MBBS
              </Link>
              <div className="pt-4 flex flex-col gap-3">
                <Button variant="outline" className="w-full" asChild>
                  <Link to="/book-counseling" onClick={() => { handleNavInteraction(); setIsMobileMenuOpen(false); scrollToTop(); }}>
                    Book Free Counselling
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
      {/* Spacer to prevent page jumping under fixed navbar */}
      <div className="h-20 w-full" />
      <EnquiryPopup open={isEnquiryOpen} onOpenChange={setIsEnquiryOpen} />
    </>);

}