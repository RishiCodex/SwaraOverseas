import harvardLogo from '@/assets/partners/harvard.png';
import mitLogo from '@/assets/partners/mit.png';
import stanfordLogo from '@/assets/partners/stanford.png';
import oxfordLogo from '@/assets/partners/oxford.png';
import cambridgeLogo from '@/assets/partners/cambridge.png';
import torontoLogo from '@/assets/partners/toronto.png';
import melbourneLogo from '@/assets/partners/melbourne.png';
import imperialLogo from '@/assets/partners/imperial.png';

const partners = [
  { name: 'Harvard University', logo: harvardLogo },
  { name: 'MIT', logo: mitLogo },
  { name: 'Stanford University', logo: stanfordLogo },
  { name: 'University of Oxford', logo: oxfordLogo },
  { name: 'University of Cambridge', logo: cambridgeLogo },
  { name: 'University of Toronto', logo: torontoLogo },
  { name: 'University of Melbourne', logo: melbourneLogo },
  { name: 'Imperial College London', logo: imperialLogo },
];

export default function PartnersSection() {
  return (
    <section className="py-16 bg-cream">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
            Our Partners
          </span>
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
            Partnered with World's Leading Universities
          </h2>
        </div>

        {/* Scrolling Logos */}
        <div className="relative overflow-hidden">
          <div className="flex animate-[scroll_30s_linear_infinite] gap-16">
            {[...partners, ...partners].map((partner, index) => (
              <div 
                key={`${partner.name}-${index}`} 
                className="flex-shrink-0 w-24 h-24 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
              >
                <img 
                  src={partner.logo} 
                  alt={partner.name}
                  className="max-w-full max-h-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
