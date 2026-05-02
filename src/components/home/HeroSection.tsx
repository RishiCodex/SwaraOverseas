
import heroStudent from '@/assets/hero-student.png';

export default function HeroSection() {
  return (
    <section className="relative bg-background overflow-hidden max-md:min-h-[100vh] max-md:flex max-md:flex-col max-md:justify-center">
      <div className="container-custom relative z-10 w-full max-md:py-10">
        <div className="grid lg:grid-cols-[0.95fr_1.05fr] gap-12 items-center">
          {/* Left Content */}
          <div>
            <p className="text-muted-foreground text-lg mb-4 animate-fade-in">
              Discover the possibility . . .
            </p>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-fade-in" style={{ animationDelay: '0.1s' }}>
              Start your Journey{' '}
              <br />
              to <span className="text-gold">STUDY ABROAD</span> at your dream destination
            </h1>

            <p className="text-lg text-muted-foreground mb-2 leading-relaxed animate-fade-in" style={{ animationDelay: '0.2s' }}>
              We are available to Consult on taking your Higher Education to
              the next level <span className="text-gold font-medium">wherever, whenever & however</span> it helps.
            </p>
          </div>

          {/* Right Side - Student Image with Floating Cards */}
          <div className="relative hidden lg:block lg:-translate-y-6 xl:-translate-y-8">
            <img
              src={heroStudent}
              alt="Student holding books"
              className="block w-full max-w-3xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto relative z-10 lg:-mb-8 xl:-mb-10"
              width={1300}
              height={1664}
            />


          </div>
        </div>
      </div>
    </section>
  );
}
