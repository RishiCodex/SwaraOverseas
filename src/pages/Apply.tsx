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
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Upload, CheckCircle, ArrowRight } from 'lucide-react';
import { z } from 'zod';

const step1Schema = z.object({
  firstName: z.string().trim().min(2, 'First name must be at least 2 characters').max(100),
  lastName: z.string().trim().min(2, 'Last name must be at least 2 characters').max(100),
  email: z.string().trim().email('Invalid email address').max(255),
  phone: z.string().trim().regex(/^\+?[6-9]\d{9}$/, 'Enter a valid Indian phone number'),
  dateOfBirth: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid date'),
});

const step2Schema = z.object({
  country: z.string().min(1, 'Please select a country'),
  course: z.string().min(1, 'Please select a course'),
  intake: z.string().min(1, 'Please select an intake'),
  qualification: z.string().trim().min(2, 'Qualification is required').max(200),
  percentage: z.string().trim().min(1, 'Percentage/CGPA is required').max(20),
});

const step3Schema = z.object({
  additionalInfo: z.string().trim().max(2000, 'Additional info must be under 2000 characters').optional(),
});

const countries = ['USA', 'UK', 'Canada', 'Australia', 'New Zealand', 'Germany', 'Asia', 'Europe', 'Other'];
const courses = [
  'Engineering', 
  'Computer Science', 
  'Business/MBA', 
  'Medicine', 
  'Law', 
  'Arts & Humanities',
  'Sciences',
  'Other'
];
const intakes = ['Fall 2024', 'Spring 2025', 'Fall 2025', 'Spring 2026'];

export default function Apply() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    country: '',
    course: '',
    intake: '',
    qualification: '',
    percentage: '',
    englishTest: '',
    englishScore: '',
    workExperience: '',
    budget: '',
    additionalInfo: '',
  });

  const validateStep = (s: number) => {
    let result;
    if (s === 1) result = step1Schema.safeParse(formData);
    else if (s === 2) result = step2Schema.safeParse(formData);
    else result = step3Schema.safeParse(formData);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((e) => { if (e.path[0]) fieldErrors[e.path[0] as string] = e.message; });
      setErrors(fieldErrors);
      return false;
    }
    setErrors({});
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(3)) return;
    toast({
      title: "Application Submitted!",
      description: "Thank you for applying. Our counselor will contact you within 24 hours.",
    });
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
                Apply Now
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-6">
                Start Your{' '}
                <span className="text-gold">Application</span>
              </h1>
              <p className="text-white/80 text-lg">
                Fill out the form below and take the first step towards your international education journey.
              </p>
            </div>
          </div>
        </section>

        {/* Application Form */}
        <section className="section-padding">
          <div className="container-custom max-w-4xl">
            {/* Progress Steps */}
            <div className="flex items-center justify-center mb-12">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div 
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                      step >= s 
                        ? 'bg-primary text-white' 
                        : 'bg-secondary text-muted-foreground'
                    }`}
                  >
                    {step > s ? <CheckCircle className="h-5 w-5" /> : s}
                  </div>
                  {s < 3 && (
                    <div 
                      className={`w-20 md:w-32 h-1 mx-2 ${
                        step > s ? 'bg-primary' : 'bg-secondary'
                      }`} 
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Personal Information */}
                {step === 1 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                      Personal Information
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">First Name *</label>
                        <Input value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} placeholder="Rahul" />
                        {errors.firstName && <p className="text-destructive text-sm mt-1">{errors.firstName}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Last Name *</label>
                        <Input value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} placeholder="Sharma" />
                        {errors.lastName && <p className="text-destructive text-sm mt-1">{errors.lastName}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                        <Input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="rahul.sharma@gmail.com" />
                        {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
                        <Input type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" />
                        {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Date of Birth *</label>
                      <Input type="date" value={formData.dateOfBirth} onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })} />
                      {errors.dateOfBirth && <p className="text-destructive text-sm mt-1">{errors.dateOfBirth}</p>}
                    </div>
                    <div className="flex justify-end">
                      <Button type="button" onClick={() => { if (validateStep(1)) setStep(2); }}>
                        Next Step
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 2: Academic Information */}
                {step === 2 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                      Academic & Course Preferences
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Preferred Country *</label>
                        <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
                          <SelectTrigger><SelectValue placeholder="Select country" /></SelectTrigger>
                          <SelectContent>
                            {countries.map((country) => <SelectItem key={country} value={country}>{country}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.country && <p className="text-destructive text-sm mt-1">{errors.country}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Preferred Course *</label>
                        <Select value={formData.course} onValueChange={(value) => setFormData({ ...formData, course: value })}>
                          <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
                          <SelectContent>
                            {courses.map((course) => <SelectItem key={course} value={course}>{course}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.course && <p className="text-destructive text-sm mt-1">{errors.course}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Preferred Intake *</label>
                        <Select value={formData.intake} onValueChange={(value) => setFormData({ ...formData, intake: value })}>
                          <SelectTrigger><SelectValue placeholder="Select intake" /></SelectTrigger>
                          <SelectContent>
                            {intakes.map((intake) => <SelectItem key={intake} value={intake}>{intake}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        {errors.intake && <p className="text-destructive text-sm mt-1">{errors.intake}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Highest Qualification *</label>
                        <Input value={formData.qualification} onChange={(e) => setFormData({ ...formData, qualification: e.target.value })} placeholder="Bachelor's in Computer Science" />
                        {errors.qualification && <p className="text-destructive text-sm mt-1">{errors.qualification}</p>}
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Percentage/CGPA *</label>
                        <Input value={formData.percentage} onChange={(e) => setFormData({ ...formData, percentage: e.target.value })} placeholder="85% or 8.5 CGPA" />
                        {errors.percentage && <p className="text-destructive text-sm mt-1">{errors.percentage}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Work Experience (Years)</label>
                        <Input value={formData.workExperience} onChange={(e) => setFormData({ ...formData, workExperience: e.target.value })} placeholder="e.g., 2 years" />
                      </div>
                    </div>
                    <div className="flex justify-between">
                      <Button type="button" variant="outline" onClick={() => setStep(1)}>Previous</Button>
                      <Button type="button" onClick={() => { if (validateStep(2)) setStep(3); }}>
                        Next Step
                        <ArrowRight className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                )}

                {/* Step 3: Additional Information */}
                {step === 3 && (
                  <div className="space-y-6">
                    <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                      Additional Information
                    </h2>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">English Test (if any)</label>
                        <Select value={formData.englishTest} onValueChange={(value) => setFormData({ ...formData, englishTest: value })}>
                          <SelectTrigger><SelectValue placeholder="Select test" /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="ielts">IELTS</SelectItem>
                            <SelectItem value="toefl">TOEFL</SelectItem>
                            <SelectItem value="pte">PTE</SelectItem>
                            <SelectItem value="duolingo">Duolingo</SelectItem>
                            <SelectItem value="none">Not Yet Taken</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">Score (if applicable)</label>
                        <Input value={formData.englishScore} onChange={(e) => setFormData({ ...formData, englishScore: e.target.value })} placeholder="e.g., 7.5 bands" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Budget Range (USD)</label>
                      <Select value={formData.budget} onValueChange={(value) => setFormData({ ...formData, budget: value })}>
                        <SelectTrigger><SelectValue placeholder="Select budget range" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="below-20k">Below $20,000</SelectItem>
                          <SelectItem value="20k-40k">$20,000 - $40,000</SelectItem>
                          <SelectItem value="40k-60k">$40,000 - $60,000</SelectItem>
                          <SelectItem value="above-60k">Above $60,000</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Upload Documents (Optional)</label>
                      <div className="border-2 border-dashed border-border rounded-xl p-8 text-center hover:border-primary/50 transition-colors cursor-pointer">
                        <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                        <p className="text-muted-foreground">Drag & drop files here or <span className="text-primary">browse</span></p>
                        <p className="text-sm text-muted-foreground mt-1">PDF, DOC, JPEG (Max 5MB each)</p>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">Anything else you'd like to share?</label>
                      <Textarea rows={4} value={formData.additionalInfo} onChange={(e) => setFormData({ ...formData, additionalInfo: e.target.value })} placeholder="Tell us about your goals, specific universities you're interested in, or any questions..." />
                      {errors.additionalInfo && <p className="text-destructive text-sm mt-1">{errors.additionalInfo}</p>}
                    </div>
                    <div className="flex justify-between">
                      <Button type="button" variant="outline" onClick={() => setStep(2)}>Previous</Button>
                      <Button type="submit" variant="gold">
                        Submit Application
                        <CheckCircle className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
