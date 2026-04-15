import whoWeAreImg from '@/assets/who-we-are.jpg';

export default function WhoWeAreSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-accent font-semibold mb-2 tracking-wider uppercase text-sm">
              Who we are . . .
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Student Visa Consultants in{' '}
              <span className="text-primary">Vapi</span>
            </h2>
            <p className="text-muted-foreground text-lg mb-4">
              Are you looking to study abroad but unsure of the process? You've landed at the right destination! Let our overseas consultancy guide you to grab your dream opportunities.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed">
              Swara Overseas is specializing in Study Abroad Counselling & Student Visa Consultants for international studies, we've been there for aspiring people; carrying over a decade of mutual trust and international expertise. We, at our company, are experts at assisting students planning to go abroad, particularly for higher studies. Our consultancy of Study Abroad Consultants in Vapi is highly sought after, and we have developed a system which not only assists students to go abroad but also takes care of the other formalities related to it.
            </p>
          </div>

          {/* Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <img
              src={whoWeAreImg}
              alt="Swara Overseas consultancy helping students with study abroad guidance"
              className="w-full h-[400px] lg:h-[480px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
