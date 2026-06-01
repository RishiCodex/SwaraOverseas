import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Calendar as CalendarIcon, Video, MapPin, CheckCircle } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { z } from 'zod';

const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  phone: z.string().trim().regex(/^\+?[6-9]\d{9}$/, 'Enter a valid Indian mobile number'),
  interest: z.string().min(1, 'Please select an interest'),
  otherInterest: z.string().trim().optional(),
  message: z.string().trim().max(1000, 'Message too long').optional(),
}).refine((data) => {
  if (data.interest === 'other') {
    return !!data.otherInterest && data.otherInterest.trim().length > 0;
  }
  return true;
}, {
  message: 'Please specify your interest',
  path: ['otherInterest'],
});

type BookingErrors = Partial<Record<'name' | 'email' | 'phone' | 'interest' | 'otherInterest' | 'message', string>>;

const timeSlots = [
  '10:00 AM', '11:00 AM', '12:00 PM',
  '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM'
];

export default function BookCounseling() {
  const { toast } = useToast();
  const [date, setDate] = useState<Date>();
  const [time, setTime] = useState('');
  const [mode, setMode] = useState<'online' | 'offline'>('online');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    otherInterest: '',
    message: '',
  });
  const [errors, setErrors] = useState<BookingErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time) {
      toast({
        title: "Please select date and time",
        description: "Choose a convenient date and time for your counseling session.",
        variant: "destructive",
      });
      return;
    }
    const result = bookingSchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: BookingErrors = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof BookingErrors;
        fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      interest: formData.interest === 'other' ? formData.otherInterest : formData.interest,
      specify: formData.interest === 'other' ? formData.otherInterest : '',
      date: format(date, 'yyyy-MM-dd'),
      time: time,
      questions: formData.message || '',
    };

    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbyNce538JptVVrPmsd-fL9vgnyjPQZqYQnTFsjIwsaAdqf4dOEUzOm7LP7Bcl5_nJlY/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
          mode: 'no-cors',
        }
      );

      toast({
        title: "Booking Confirmed!",
        description: `Your ${mode} counseling session is scheduled for ${format(date, 'PPP')} at ${time}.`,
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        interest: '',
        otherInterest: '',
        message: '',
      });
      setDate(undefined);
      setTime('');
    } catch (error) {
      console.error("Error submitting form:", error);
      toast({
        title: "Something went wrong",
        description: "There was an error saving your booking. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-hero-gradient text-white py-16">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
                Free Counseling
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Book Your{' '}
                <span className="text-gold">Free Session</span>
              </h1>
              <p className="text-white/80 text-lg">
                Schedule a one-on-one session with our expert counselors. 
                It's free, no obligations!
              </p>
            </div>
          </div>
        </section>

        {/* Booking Form */}
        <section className="section-padding">
          <div className="container-custom max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Benefits */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  What You'll Get
                </h2>
                <ul className="space-y-4 mb-8">
                  {[
                    'Profile evaluation and analysis',
                    'Country and university recommendations',
                    'Course selection guidance',
                    'Visa process overview',
                    'Scholarship opportunities',
                    'Timeline and budget planning',
                    'All your questions answered',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-gold" />
                      <span className="text-foreground">{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Mode Selection */}
                <h3 className="font-semibold text-foreground mb-4">Choose Mode</h3>
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <button
                    type="button"
                    onClick={() => setMode('online')}
                    className={cn(
                      'p-4 rounded-xl border-2 text-left transition-all',
                      mode === 'online' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/30'
                    )}
                  >
                    <Video className={cn('h-6 w-6 mb-2', mode === 'online' ? 'text-primary' : 'text-muted-foreground')} />
                    <p className="font-semibold text-foreground">Online</p>
                    <p className="text-sm text-muted-foreground">Video call session</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMode('offline')}
                    className={cn(
                      'p-4 rounded-xl border-2 text-left transition-all',
                      mode === 'offline' 
                        ? 'border-primary bg-primary/5' 
                        : 'border-border hover:border-primary/30'
                    )}
                  >
                    <MapPin className={cn('h-6 w-6 mb-2', mode === 'offline' ? 'text-primary' : 'text-muted-foreground')} />
                    <p className="font-semibold text-foreground">In-Person</p>
                    <p className="text-sm text-muted-foreground">Visit our office</p>
                  </button>
                </div>

                {mode === 'offline' && (
                  <div className="bg-cream rounded-xl p-4">
                    <h4 className="font-semibold text-foreground mb-2">Office Location</h4>
                    <p className="text-muted-foreground text-sm">
                      A-372, Fortune Landmark, 3rd Floor,<br />
                      Above Haldiram's, Via Road GIDC,<br />
                      Vapi - 396195
                    </p>
                  </div>
                )}
              </div>

              {/* Form */}
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Full Name *
                    </label>
                    <Input 
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Rahul Sharma"
                    />
                    {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email *
                      </label>
                        <Input 
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="rahul.sharma@gmail.com"
                        />
                        {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Phone *
                        </label>
                        <Input 
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+91 98765 43210"
                        />
                        {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      What are you interested in? *
                    </label>
                    <Select 
                      value={formData.interest}
                      onValueChange={(value) => {
                        setFormData({ 
                          ...formData, 
                          interest: value,
                          otherInterest: value === 'other' ? formData.otherInterest : '' 
                        });
                        if (errors.interest) {
                          setErrors(prev => ({ ...prev, interest: undefined }));
                        }
                        if (errors.otherInterest) {
                          setErrors(prev => ({ ...prev, otherInterest: undefined }));
                        }
                      }}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select interest" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="study-abroad">Study Abroad</SelectItem>
                        <SelectItem value="visa">Visa Guidance</SelectItem>
                        <SelectItem value="ielts">Online Coaching</SelectItem>
                        <SelectItem value="mbbs-abroad-india">MBBS Abroad/ India</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {formData.interest === 'other' && (
                    <div className="animate-fade-in">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Please specify *
                      </label>
                      <Input 
                        required
                        value={formData.otherInterest}
                        onChange={(e) => {
                          setFormData({ ...formData, otherInterest: e.target.value });
                          if (errors.otherInterest) {
                            setErrors(prev => ({ ...prev, otherInterest: undefined }));
                          }
                        }}
                        placeholder=""
                      />
                      {errors.otherInterest && <p className="text-destructive text-sm mt-1">{errors.otherInterest}</p>}
                    </div>
                  )}
                  
                  {/* Date Picker */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Date *
                    </label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full justify-start text-left font-normal",
                            !date && "text-muted-foreground"
                          )}
                        >
                          <CalendarIcon className="mr-2 h-4 w-4" />
                          {date ? format(date, "PPP") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0 pointer-events-auto" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(date) => date < new Date() || date.getDay() === 0}
                          initialFocus
                          className="pointer-events-auto"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Time Slots */}
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Preferred Time *
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={cn(
                            'py-2 px-3 rounded-lg text-sm font-medium transition-colors',
                            time === slot 
                              ? 'bg-primary text-white' 
                              : 'bg-secondary hover:bg-primary/10'
                          )}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Any specific questions? (Optional)
                    </label>
                    <Textarea 
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us what you'd like to discuss..."
                    />
                  </div>

                  <Button type="submit" variant="gold" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? "Booking..." : "Book Free Session"}
                    {!isSubmitting && <CheckCircle className="h-5 w-5" />}
                  </Button>
                  <p className="text-center text-sm text-muted-foreground">
                    100% Free • No Obligations • Expert Guidance
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
