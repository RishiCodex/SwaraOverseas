import { useEffect, useState, useRef, type ComponentType } from 'react';
import { Globe, School, Laptop, GraduationCap, Trophy, BookOpen, Sparkles } from 'lucide-react';

type StatItem = {
  icon: ComponentType<{ className?: string }>;
  value: number;
  suffix: string;
  label: string;
  isDecimal?: boolean;
};

const stats: StatItem[] = [
  {
    icon: Globe,
    value: 22,
    suffix: '+',
    label: 'Countries',
  },
  {
    icon: School,
    value: 800,
    suffix: '+',
    label: 'Universities',
  },
  {
    icon: Laptop,
    value: 3000,
    suffix: '+',
    label: 'Courses',
  },
  {
    icon: GraduationCap,
    value: 5248,
    suffix: '+',
    label: 'Happy Students',
  },
  {
    icon: Trophy,
    value: 98.67,
    suffix: '%',
    label: 'Visa Success Ratio',
    isDecimal: true,
  },
];

function Counter({ end, suffix, isDecimal }: { end: number; suffix: string; isDecimal?: boolean }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let start = 0;
          const duration = 2000;
          const increment = end / (duration / 16);
          
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              setCount(end);
              clearInterval(timer);
            } else {
              setCount(isDecimal ? parseFloat(start.toFixed(2)) : Math.floor(start));
            }
          }, 16);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, hasAnimated, isDecimal]);

  return (
    <div ref={ref} className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
      {isDecimal ? count.toFixed(2) : count.toLocaleString()}{suffix}
    </div>
  );
}

export default function StatsSection() {
  return (
    <section className="py-16 md:py-20 bg-primary relative overflow-hidden">
      {/* Decorative scattered icons */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <GraduationCap className="absolute top-6 left-[5%] h-10 w-10 text-primary-foreground rotate-[-15deg]" />
        <School className="absolute top-8 right-[10%] h-8 w-8 text-primary-foreground rotate-[12deg]" />
        <Globe className="absolute bottom-8 left-[15%] h-9 w-9 text-primary-foreground rotate-[-8deg]" />
        <BookOpen className="absolute bottom-6 right-[20%] h-8 w-8 text-primary-foreground rotate-[10deg]" />
        <Trophy className="absolute top-12 right-[30%] h-7 w-7 text-primary-foreground rotate-[-10deg]" />
        <Sparkles className="absolute bottom-10 left-[40%] h-8 w-8 text-primary-foreground" />
      </div>

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-6">
          {stats.map((stat, index) => (
            <div 
              key={stat.label} 
              className="text-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center justify-center mb-5">
                <stat.icon className="h-11 w-11 text-primary-foreground/95 stroke-[1.8]" />
              </div>
              <Counter end={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
              <p className="text-primary-foreground/70 text-sm mt-2 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
