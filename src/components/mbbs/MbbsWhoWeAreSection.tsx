import { Globe, Stethoscope, Users, BarChart3 } from 'lucide-react';

export default function MbbsWhoWeAreSection() {
  return (
    <section className="section-padding bg-background border-t border-border/50">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="font-sans order-2 lg:order-1">
            <p className="text-sm md:text-base font-semibold tracking-wide mb-3 text-gold">
              Who we are . . .
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-[2.25rem] font-bold text-foreground leading-tight mb-6">
              Pioneer of MBBS Study Abroad Consultancy in{' '}
              <span className="inline-block border-b-[5px] border-gold pb-0.5">
                Gujarat
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-base md:text-lg leading-relaxed">
              <p>
                Are you looking to study medicine from abroad but unsure about the right country and right university?
                You&apos;ve landed at the right destination! Let our experienced consultancy guide you in fulfilling your
                dream of becoming a successful doctor.
              </p>
              <p>
                We are a group of Visa zone Education &amp; Immigration Services Pvt. Ltd. with a team of experienced
                professionals specialising in MBBS study abroad counselling. Since 2009, we have been helping students
                choose the right country and medical university based on their academic background and budget.
              </p>
              <p>
                Our MBBS abroad consultancy is highly sought after in many cities across Gujarat. We have developed a
                structured system that not only assists students in securing admission to medical universities abroad but
                also takes care of all necessary formalities.
              </p>
            </div>
          </div>

          <div className="relative order-1 lg:order-2 min-h-[300px] sm:min-h-[360px] lg:min-h-[420px]">
            <div className="relative h-full rounded-3xl border border-border bg-gradient-to-br from-primary/[0.06] via-gold/10 to-primary/[0.12] overflow-hidden p-6 sm:p-8">
              <Globe
                className="absolute -right-4 top-1/2 h-48 w-48 -translate-y-1/2 text-primary/10 sm:h-64 sm:w-64"
                strokeWidth={1}
                aria-hidden
              />
              <div className="absolute left-[8%] top-[10%] flex items-center gap-2 text-primary/15">
                <BarChart3 className="h-24 w-24 sm:h-28 sm:w-28" strokeWidth={1} aria-hidden />
              </div>
              <div className="relative z-10 flex h-full flex-col items-center justify-center gap-6 pt-4">
                <div className="flex items-center gap-3 rounded-full border border-border/80 bg-white/90 px-5 py-3 shadow-md backdrop-blur-sm">
                  <div className="flex -space-x-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-sky-100 text-primary">
                      <Stethoscope className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-gold/15 text-gold-dark">
                      <Users className="h-5 w-5" aria-hidden />
                    </span>
                  </div>
                  <p className="text-xs font-medium text-muted-foreground max-w-[140px] leading-snug">
                    Trusted team for your medical career abroad
                  </p>
                </div>
              </div>

              <div className="absolute left-2 top-[6%] z-20 max-w-[240px] rounded-2xl border border-border/70 bg-white p-4 shadow-lg sm:left-4 sm:max-w-[260px]">
                <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5 text-gold">
                  Join with leader
                </p>
                <p className="text-xs leading-snug text-foreground">
                  Swara Overseas leads with transparent counselling and dependable support at every step.
                </p>
              </div>

              <div className="absolute bottom-[8%] right-2 z-20 max-w-[240px] rounded-2xl border border-border/70 bg-white p-4 shadow-lg sm:right-4 sm:max-w-[260px]">
                <p className="text-[10px] font-bold uppercase tracking-wider mb-1.5 text-gold">
                  Our moto
                </p>
                <p className="text-xs leading-snug text-foreground">
                  Visa zone follows a strict code of ethics and regulation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
