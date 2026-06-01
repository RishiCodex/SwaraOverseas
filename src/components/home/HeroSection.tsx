import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import heroStudent from '@/assets/hero-student.png';
import ukLandmark from '@/assets/countries/uk.jpg';

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-blue-50/60 via-white to-amber-50/20 overflow-hidden pt-6 pb-12 sm:pt-20 sm:pb-20 lg:pt-10 lg:pb-32 flex items-center">
      {/* Blended Landmark Background */}
      <div className="absolute right-0 top-0 bottom-0 w-full lg:w-1/2 opacity-[0.06] lg:opacity-[0.11] pointer-events-none mix-blend-overlay">
        <img
          src={ukLandmark}
          alt="London Big Ben Landmark"
          className="w-full h-full object-cover object-right"
        />
      </div>

      {/* Decorative Flight Path */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute left-[20%] top-[30%] w-[50%] h-[40%] hidden md:block" viewBox="0 0 400 200" fill="none">
          <path
            d="M 10 180 Q 180 10 380 90"
            stroke="hsl(var(--gold))"
            strokeWidth="2"
            strokeDasharray="6,6"
            className="opacity-40 animate-[dash_4s_linear_infinite]"
          />
          <g transform="translate(380, 90) rotate(20)">
            <path
              d="M0,0 L-8,-4 L-6,0 L-8,4 Z"
              fill="hsl(var(--gold))"
              className="opacity-80"
            />
          </g>
        </svg>
      </div>

      <div className="container-custom relative z-10 w-full">
        <div className="grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] lg:grid-cols-[1fr_1fr] gap-4 md:gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-3 sm:space-y-6">
            {/* Pill Container Badge */}
            <div className="inline-flex items-center gap-1 sm:gap-2 px-2 py-0.5 sm:px-4 sm:py-1.5 rounded-full border border-primary/10 bg-primary/5 text-primary text-[9px] sm:text-xs md:text-sm font-semibold tracking-wide animate-fade-in">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-gold animate-pulse" />
              <span>Discover the possibility . . .</span>
            </div>

            <h1 className="font-serif text-[1.25rem] sm:text-3xl md:text-5xl lg:text-6xl font-bold text-navy leading-[1.2] sm:leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Start your Journey <br className="hidden sm:inline" />
              to <span className="text-gold">STUDY ABROAD</span> <br className="sm:hidden" /> at your dream destination
            </h1>

            <p className="text-[10px] sm:text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              We are available to Consult on taking your Higher Education to the next level{' '}
              <span className="text-gold font-semibold">wherever, whenever & however</span> it helps.
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 items-stretch sm:items-center pt-2 sm:pt-4 animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <Link to="/apply" className="w-full sm:w-auto">
                <Button variant="gold" className="w-full sm:w-auto text-[10px] sm:text-sm h-8 sm:h-11 px-3 sm:px-6 flex items-center justify-center gap-1.5 sm:gap-2">
                  Apply Now
                  <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </Link>
              <Link to="/book-counseling" className="w-full sm:w-auto">
                <Button variant="outline" className="w-full sm:w-auto text-[10px] sm:text-sm h-8 sm:h-11 px-3 sm:px-6 flex items-center justify-center">
                  Book Free Counselling
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Side - Student Image centered within the right grid cell (hidden on mobile, shown on md and above) */}
          <div className="relative hidden md:flex justify-center items-end h-full w-full">
            {/* Glowing background blob */}
            <div className="absolute right-0 bottom-0 w-40 h-40 sm:w-80 sm:h-80 bg-primary/10 rounded-full filter blur-3xl -z-10 animate-pulse" />
            <div className="absolute right-4 bottom-4 w-28 h-28 sm:w-56 sm:h-56 bg-gold/15 rounded-full filter blur-2xl -z-10" />

            <img
              src={heroStudent}
              alt="Student holding books"
              className="w-full max-h-[320px] sm:max-h-[440px] md:max-h-[580px] lg:max-h-[720px] xl:max-h-[820px] object-contain object-bottom select-none drop-shadow-2xl animate-[slide-in-right_0.8s_ease-out] -mb-12 sm:-mb-20 lg:-mb-32 mx-auto"
              width={650}
              height={832}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
