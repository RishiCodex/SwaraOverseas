import { Link } from 'react-router-dom';
import chinaImg from '@/assets/countries/china.png';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import australiaImg from '@/assets/countries/australia.jpg';
import vietnamImg from '@/assets/countries/vietnam.png';
import georgiaMbbsImg from '@/assets/countries/georgia-mbbs.png';
import russiaMbbsImg from '@/assets/countries/russia-mbbs.png';
import uzbekistanMbbsImg from '@/assets/countries/uzbekistan-mbbs.png';
import nepalMbbsImg from '@/assets/countries/nepal-mbbs.png';

type MbbsDestination = {
  name: string;
  flagCode: string;
  image: string;
};

const destinations: MbbsDestination[] = [
  {
    name: 'Russia',
    flagCode: 'ru',
    image: russiaMbbsImg,
  },
  {
    name: 'Georgia',
    flagCode: 'ge',
    image: georgiaMbbsImg,
  },
  {
    name: 'Uzbekistan',
    flagCode: 'uz',
    image: uzbekistanMbbsImg,
  },
  {
    name: 'Kazakhstan',
    flagCode: 'kz',
    image: kazakhstanImg,
  },
  {
    name: 'Kyrgyzstan',
    flagCode: 'kg',
    image: australiaImg,
  },
  {
    name: 'Vietnam',
    flagCode: 'vn',
    image: vietnamImg,
  },
  {
    name: 'Nepal',
    flagCode: 'np',
    image: nepalMbbsImg,
  },
];

export default function MbbsDestinationGallerySection() {
  return (
    <section className="section-padding bg-background border-t border-border/50">
      <div className="container-custom">
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-foreground text-center max-w-4xl mx-auto mb-10 md:mb-14 leading-tight">
          Study MBBS with the best Student Visa Consultant in Vapi
        </h2>

        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 md:gap-6 lg:grid-cols-4 xl:grid-cols-7">
          {destinations.map((d) => (
            <Link
              key={d.name}
              to="/book-counseling"
              className="group block rounded-2xl border border-border bg-card shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:ring-2 hover:ring-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2"
            >
              <div className="relative h-48 sm:h-52 md:h-56">
                <img
                  src={d.image}
                  alt={`${d.name} — MBBS destination`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent pointer-events-none" />
                <div className="absolute left-1/2 bottom-0 z-10 flex -translate-x-1/2 translate-y-1/2">
                  <span className="flex h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-md ring-1 ring-border">
                    <img
                      src={`https://flagcdn.com/${d.flagCode}.svg`}
                      alt=""
                      width={112}
                      height={84}
                      className="h-full w-full object-cover object-center"
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                </div>
              </div>
              <div className="px-3 pt-10 pb-5 text-center">
                <p className="font-sans text-sm font-semibold text-foreground md:text-base">{d.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
