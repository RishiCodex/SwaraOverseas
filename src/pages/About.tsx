import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { CheckCircle, Award, Users, Target, Heart, Lightbulb, ArrowRight } from 'lucide-react';
import visionMissionImg from '@/assets/about-vision-mission.png';


const achievements = [
  { number: '8+', label: 'Years Experience' },
  { number: '1,800+', label: 'Students Placed' },
  { number: '150+', label: 'University Partners' },
  { number: '25+', label: 'Countries Covered' },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-hero-gradient text-white py-20">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
                About Us
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Empowering Dreams,{' '}
                <span className="text-gold">Building Futures</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl">
                Swara Overseas has been a trusted partner for students worldwide,
                helping them achieve their dreams of international education since 2019.
              </p>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
                  Our Story
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  A Legacy of Excellence in Education
                </h2>
                <p className="text-muted-foreground mb-4">
                  Founded in 2019, Swara Overseas began with a simple mission: to make
                  quality international education accessible to every aspiring student.
                  What started as a small consultancy has grown into one of the most
                  trusted names in overseas education.
                </p>
                <p className="text-muted-foreground mb-6">
                  Over the years, we've helped thousands of students realize their dreams
                  of studying at world-renowned universities. Our success is measured not
                  just by numbers, but by the smiles on the faces of students who've
                  achieved their goals.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {achievements.map((item) => (
                    <div key={item.label} className="bg-cream rounded-xl p-4 text-center">
                      <p className="font-serif text-3xl font-bold text-primary">{item.number}</p>
                      <p className="text-muted-foreground text-sm">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=600&h=500&fit=crop"
                  alt="Team meeting"
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -left-6 bg-primary text-white p-6 rounded-xl shadow-lg">
                  <p className="font-serif text-4xl font-bold">8+</p>
                  <p className="text-white/80">Years of Trust</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding bg-cream">
          <div className="container-custom">
            <div className="grid lg:grid-cols-12 gap-12 items-center">
              {/* Left Column - Generated Image */}
              <div className="lg:col-span-5">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[450px] lg:h-[580px] group">
                  <img
                    src={visionMissionImg}
                    alt="Swara Overseas Vision and Mission"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Right Column - Vertically Aligned Cards */}
              <div className="lg:col-span-7 space-y-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Vision</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To empower the next generation of global leaders by providing comprehensive and personalised study abroad guidance.
                  </p>
                </div>
                <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <div className="w-16 h-16 bg-gold/10 rounded-xl flex items-center justify-center mb-6">
                    <Heart className="h-8 w-8 text-gold" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-foreground mb-4">Our Mission</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    To assist students in identifying the best program and institution that matches their academic and personal goals, and guide them through the application and visa process. We strive to provide students with the tools, resources, and information they need to make informed decisions about studying abroad. We aim to help students with the best study abroad counselling to not only succeed academically but also develop intercultural competencies, skills, and experiences that will benefit them in their future careers and as global citizens.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Values */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
                Our Values
              </span>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                What Drives Us Every Day
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: CheckCircle, title: 'Integrity', desc: 'Honest guidance and transparent processes in everything we do.' },
                { icon: Award, title: 'Excellence', desc: 'Committed to delivering the highest quality of service.' },
                { icon: Users, title: 'Student-First', desc: 'Your success and satisfaction is our top priority.' },
                { icon: Lightbulb, title: 'Innovation', desc: 'Constantly evolving to serve you better.' },
                { icon: Heart, title: 'Empathy', desc: 'Understanding your unique journey and challenges.' },
                { icon: Target, title: 'Results', desc: 'Focused on achieving your goals, not just promises.' },
              ].map((value) => (
                <div key={value.title} className="text-center p-6 rounded-2xl hover:bg-cream transition-colors">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>


        {/* CTA */}
        <section className="py-20 bg-hero-gradient">
          <div className="container-custom text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Journey?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of students who've achieved their dreams with our guidance.
            </p>
            <Button variant="gold" size="lg" asChild>
              <Link to="/book-counseling">
                Book Free Consultation
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
