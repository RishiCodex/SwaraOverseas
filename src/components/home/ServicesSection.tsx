import { 
  GraduationCap, 
  Globe, 
  FileCheck, 
  BookOpen, 
  Users, 
  Award,
  Plane,
  HeadphonesIcon
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: GraduationCap,
    title: 'Study Abroad Counseling',
    description: 'Personalized guidance to help you choose the right country, university, and course based on your goals.',
    link: '/services#counseling',
  },
  {
    icon: Globe,
    title: 'University Selection',
    description: 'Access to 150+ partner universities worldwide with tailored recommendations for your profile.',
    link: '/services#university',
  },
  {
    icon: FileCheck,
    title: 'Visa Guidance',
    description: 'End-to-end visa documentation support with 98% approval rate across all countries.',
    link: '/services#visa',
  },
  {
    icon: BookOpen,
    title: 'Online Coaching',
    description: 'Expert coaching for English proficiency tests with proven strategies for high scores.',
    link: '/services#counseling',
  },
  {
    icon: Users,
    title: 'Immigration Services',
    description: 'Comprehensive PR and immigration guidance for those looking to settle abroad.',
    link: '/services#immigration',
  },
  {
    icon: Award,
    title: 'Scholarship Guidance',
    description: 'Maximize your chances of securing scholarships worth thousands of dollars.',
    link: '/services#scholarship',
  },
  {
    icon: Plane,
    title: 'Pre-Departure Support',
    description: 'Travel arrangements, accommodation guidance, and cultural orientation before you fly.',
    link: '/services#pre-departure',
  },
  {
    icon: HeadphonesIcon,
    title: 'Post-Arrival Assistance',
    description: 'Continued support after you land including banking, phone, and settlement help.',
    link: '/services#post-arrival',
  },
];

export default function ServicesSection() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
            What We Offer
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Comprehensive Services for Your{' '}
            <span className="text-primary">Global Journey</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From your first consultation to settling in your dream destination, 
            we provide complete support at every step of your international education journey.
          </p>
        </div>

        {/* Services Grid / Horizontal Scroll Row on Mobile */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-6 md:pb-0 md:grid md:grid-cols-2 lg:grid-cols-4 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          {services.map((service, index) => (
            <Link
              key={service.title}
              to={service.link}
              className="group bg-card rounded-2xl p-6 shadow-md card-hover border border-border/50 w-[260px] md:w-auto shrink-0 snap-center"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-5 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="h-7 w-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {service.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
