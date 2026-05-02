import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MbbsLeadSection from '@/components/mbbs/MbbsLeadSection';
import { Globe, FileCheck, GraduationCap } from 'lucide-react';

const highlights = [
  {
    icon: Globe,
    title: 'Country guidance',
    description:
      'Compare MBBS pathways across recognised universities and choose a destination that fits your goals and budget.',
  },
  {
    icon: FileCheck,
    title: 'Admissions & documentation',
    description:
      'Support with application forms, academic records, eligibility checks, and timelines so nothing is missed.',
  },
  {
    icon: GraduationCap,
    title: 'Visa & pre-departure',
    description:
      'Guidance on visa requirements, interviews where applicable, and preparation before you travel for your degree.',
  },
];

export default function Mbbs() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <MbbsLeadSection />

        <section className="section-padding">
          <div className="container-custom">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                How we support MBBS aspirants
              </h2>
              <p className="text-muted-foreground text-lg">
                Whether you are exploring options or ready to apply, our team works with you on profile review,
                university fit, and the paperwork that comes with studying medicine abroad.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {highlights.map((item) => (
                <div key={item.title} className="bg-card border rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                    <item.icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-serif text-xl font-bold text-foreground mb-3">{item.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
