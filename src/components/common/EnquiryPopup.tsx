import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import heroStudent from '@/assets/hero-student.png';
import heroStudents from '@/assets/hero-students.jpg';
import whoWeAreImg from '@/assets/who-we-are.jpg';
import usaPopularCoursesImg from '@/assets/usa-popular-courses.jpg';
import popupEuropeImg2 from '@/assets/popup-europe-2.png';
import popupIntake2026Img from '@/assets/popup-intake-2026.png';

type EnquiryPopupProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const countries = [
  'USA', 'Canada', 'Australia', 'New Zealand', 'UK', 'Ireland', 'France',
  'Sweden', 'Finland', 'Netherlands', 'Denmark', 'Switzerland', 'Poland',
  'Singapore', 'Malaysia', 'Japan', 'UAE', 'South Korea',
];

const popupSlides = [
  {
    preTitle: 'Apply for',
    highlight: '2025 Intakes',
    title: 'Global Destinations',
    subtitle: 'Choose your dream country and start your journey.',
    countries: [
      { flag: '🇺🇸', name: 'USA' },
      { flag: '🇨🇦', name: 'Canada' },
      { flag: '🇦🇺', name: 'Australia' },
      { flag: '🇳🇿', name: 'New Zealand' },
      { flag: '🇬🇧', name: 'UK' },
      { flag: '🇪🇺', name: 'Europe' },
    ],
    theme: 'bg-white',
    overlay: '',
    textClass: 'text-foreground',
    mutedClass: 'text-muted-foreground',
    image: popupEuropeImg2,
  },
  {
    preTitle: 'FREE Education in',
    highlight: 'EUROPE',
    title: 'Top European Picks',
    subtitle: 'Explore affordable and quality education options.',
    countries: [
      { flag: '🇧🇪', name: 'Belgium' },
      { flag: '🇮🇹', name: 'Italy' },
      { flag: '🇳🇴', name: 'Norway' },
      { flag: '🇦🇹', name: 'Austria' },
      { flag: '🇩🇪', name: 'Germany' },
      { flag: '🇸🇪', name: 'Sweden' },
    ],
    theme: 'bg-white',
    overlay: '',
    textClass: 'text-foreground',
    mutedClass: 'text-muted-foreground',
    image: heroStudents,
  },
  {
    preTitle: 'Book a',
    highlight: 'FREE',
    title: 'Counseling Session',
    subtitle: 'Get personalized guidance from our experts.',
    countries: [
      { flag: '🇦🇪', name: 'UAE' },
      { flag: '🇸🇬', name: 'Singapore' },
      { flag: '🇲🇾', name: 'Malaysia' },
      { flag: '🇯🇵', name: 'Japan' },
      { flag: '🇰🇷', name: 'South Korea' },
      { flag: '🇱🇰', name: 'Sri Lanka' },
    ],
    theme: 'bg-[#a6cf45]',
    overlay: 'bg-[#a6cf45]/60',
    textClass: 'text-[#0d1321]',
    mutedClass: 'text-[#0d1321]/80',
    image: whoWeAreImg,
  },
  {
    preTitle: 'Career-focused',
    highlight: 'Programs',
    title: 'Industry Ready Courses',
    subtitle: 'Find top destinations and high-demand programs.',
    countries: [
      { flag: '🇺🇸', name: 'USA' },
      { flag: '🇨🇦', name: 'Canada' },
      { flag: '🇬🇧', name: 'UK' },
      { flag: '🇸🇬', name: 'Singapore' },
      { flag: '🇦🇺', name: 'Australia' },
      { flag: '🇳🇿', name: 'New Zealand' },
    ],
    theme: 'bg-white',
    overlay: '',
    textClass: 'text-foreground',
    mutedClass: 'text-muted-foreground',
    image: usaPopularCoursesImg,
  },
  {
    preTitle: 'Apply for',
    highlight: '2026 Intakes',
    title: 'Admissions Open',
    subtitle: 'Plan early for top destinations and better options.',
    countries: [
      { flag: '🇺🇸', name: 'USA' },
      { flag: '🇨🇦', name: 'Canada' },
      { flag: '🇦🇺', name: 'Australia' },
      { flag: '🇳🇿', name: 'New Zealand' },
      { flag: '🇬🇧', name: 'UK' },
      { flag: '🇪🇺', name: 'Europe' },
    ],
    theme: 'bg-white',
    overlay: '',
    textClass: 'text-foreground',
    mutedClass: 'text-muted-foreground',
    image: popupIntake2026Img,
  },
] as const;

export default function EnquiryPopup({ open, onOpenChange }: EnquiryPopupProps) {
  const { toast } = useToast();
  const [slideIndex, setSlideIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    course: '',
    country: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: 'Enquiry Sent',
      description: 'Thank you. Our team will contact you shortly.',
    });
    onOpenChange(false);
  };

  const activeSlide = popupSlides[slideIndex];

  const handlePrevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? popupSlides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setSlideIndex((prev) => (prev === popupSlides.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (!open) return;
    const intervalId = window.setInterval(() => {
      setSlideIndex((prev) => (prev === popupSlides.length - 1 ? 0 : prev + 1));
    }, 3000);

    return () => window.clearInterval(intervalId);
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl w-[calc(100vw-1rem)] sm:w-full max-h-[calc(100dvh-1rem)] overflow-y-auto overscroll-contain p-0 gap-0">
        <DialogTitle className="sr-only">Study Abroad Enquiry Form</DialogTitle>
        <div className="grid md:grid-cols-[42%_58%] md:min-h-[620px]">
          <div className="relative h-[min(280px,32vh)] shrink-0 md:h-full md:min-h-[320px]">
            <img
              src={activeSlide.image}
              alt="Study abroad promotion"
              className="absolute inset-0 w-full h-full object-cover"
            />
            {activeSlide.overlay ? <div className={`absolute inset-0 ${activeSlide.overlay}`} /> : null}

            <button
              type="button"
              aria-label="Previous slide"
              onClick={handlePrevSlide}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow border border-border flex items-center justify-center hover:bg-secondary transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-foreground" />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={handleNextSlide}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow border border-border flex items-center justify-center hover:bg-secondary transition-colors"
            >
              <ChevronRight className="h-5 w-5 text-foreground" />
            </button>

            <div className="absolute bottom-3 left-0 right-0 z-10 flex justify-center gap-2">
              {popupSlides.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-2 rounded-full transition-all ${idx === slideIndex ? 'w-8 bg-white' : 'w-2 bg-white/60'}`}
                />
              ))}
            </div>
          </div>

          <div className="p-6 md:p-8 h-full bg-white">
            <h3 className="font-serif text-2xl font-bold mb-1">Drop Us a Line</h3>
            <p className="text-muted-foreground text-sm mb-5">
              Reach out to us and our experts will get back to you shortly.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3">
                <Input
                  placeholder="Name *"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  placeholder="Phone *"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <Input
                  type="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Select onValueChange={(value) => setFormData({ ...formData, course: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="engineering">Engineering</SelectItem>
                    <SelectItem value="business">Business</SelectItem>
                    <SelectItem value="medicine">Medicine</SelectItem>
                    <SelectItem value="it">IT / Computer Science</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Select onValueChange={(value) => setFormData({ ...formData, country: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Country *" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Textarea
                rows={4}
                placeholder="Message *"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
              <Button type="submit" className="w-full sm:w-auto" variant="gold">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
