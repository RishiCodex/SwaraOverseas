import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    course: 'MS in Computer Science',
    university: 'Stanford University',
    country: 'USA',
    flag: '🇺🇸',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    rating: 5,
    text: "Swara Overseas made my dream of studying at Stanford a reality. From profile building to visa interview prep, their guidance was exceptional. I couldn't have done it without them!",
  },
  {
    id: 2,
    name: 'Rahul Patel',
    course: 'MBA',
    university: 'London Business School',
    country: 'UK',
    flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    rating: 5,
    text: "The team's knowledge about UK universities and visa process is remarkable. They helped me secure admission with a scholarship. Highly recommended for anyone looking to study abroad!",
  },
  {
    id: 3,
    name: 'Ananya Reddy',
    course: 'Bachelor of Engineering',
    university: 'University of Toronto',
    country: 'Canada',
    flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    rating: 5,
    text: "I was confused about choosing between Canada and Australia. The counselors at Swara Overseas helped me understand my options clearly. Now I'm living my dream in Toronto!",
  },
  {
    id: 4,
    name: 'Vikram Singh',
    course: 'Master of Data Science',
    university: 'University of Melbourne',
    country: 'Australia',
    flag: '🇦🇺',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
    rating: 5,
    text: "The IELTS coaching was fantastic! Scored 8.5 bands. The visa process was smooth thanks to their meticulous documentation support. Best decision to choose Swara Overseas!",
  },
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="section-padding">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
            Success Stories
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            What Our Students{' '}
            <span className="text-primary">Say About Us</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Hear from students who achieved their dreams with our guidance
          </p>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-card rounded-3xl shadow-xl p-8 md:p-12 border border-border/50">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 w-12 h-12 bg-gold rounded-full flex items-center justify-center shadow-gold">
              <Quote className="h-6 w-6 text-white" />
            </div>

            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Student Info */}
              <div className="text-center md:text-left">
                <img 
                  src={currentTestimonial.image} 
                  alt={currentTestimonial.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto md:mx-0 mb-4 border-4 border-gold/20"
                />
                <h4 className="font-serif text-xl font-bold text-foreground">
                  {currentTestimonial.name}
                </h4>
                <p className="text-primary font-medium text-sm">
                  {currentTestimonial.course}
                </p>
                <p className="text-muted-foreground text-sm">
                  {currentTestimonial.university}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2 mt-2">
                  <span className="text-2xl">{currentTestimonial.flag}</span>
                  <span className="text-muted-foreground text-sm">{currentTestimonial.country}</span>
                </div>
                <div className="flex justify-center md:justify-start gap-1 mt-3">
                  {[...Array(currentTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <div className="md:col-span-2">
                <p className="text-lg md:text-xl text-foreground leading-relaxed italic">
                  "{currentTestimonial.text}"
                </p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-all ${
                      index === currentIndex 
                        ? 'bg-primary w-8' 
                        : 'bg-border hover:bg-primary/30'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon" onClick={prevTestimonial}>
                  <ChevronLeft className="h-5 w-5" />
                </Button>
                <Button variant="outline" size="icon" onClick={nextTestimonial}>
                  <ChevronRight className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Small Testimonial Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {testimonials.map((testimonial, index) => (
            <button
              key={testimonial.id}
              onClick={() => setCurrentIndex(index)}
              className={`p-4 rounded-xl border text-left transition-all ${
                index === currentIndex 
                  ? 'bg-primary/5 border-primary' 
                  : 'bg-card border-border/50 hover:border-primary/30'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.country} {testimonial.flag}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
