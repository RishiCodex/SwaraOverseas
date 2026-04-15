import { Globe, CheckCircle } from 'lucide-react';
import singaporeImg from '@/assets/countries/singapore.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';

export interface AsiaCountry {
  name: string;
  flag: string;
  description: string;
  quickFacts: string[];
}

export const asiaCountries: AsiaCountry[] = [
  {
    name: 'Singapore',
    flag: '🇸🇬',
    description: 'Singapore is a global education hub known for world-class universities, strong industry ties, and a safe multicultural environment. Students benefit from modern infrastructure and excellent career exposure in finance, technology, and business.',
    quickFacts: [
      'Home to globally ranked institutions like NUS and NTU',
      'Excellent safety, public transport, and student lifestyle',
      'Strong employability and internship opportunities',
      'English is widely used in education and business',
      'Post-study employment pathways are available',
    ],
  },
  {
    name: 'Malaysia',
    flag: '🇲🇾',
    description: 'Malaysia offers affordable education with internationally recognized universities and branch campuses of top global institutions. It is a popular destination for students seeking quality education at lower tuition and living costs.',
    quickFacts: [
      'Affordable tuition and living compared to many countries',
      'Many programs delivered fully in English',
      'Strong options in engineering, business, and IT',
      'Welcoming multicultural student community',
      'Growing higher-education and research ecosystem',
    ],
  },
  {
    name: 'UAE',
    flag: '🇦🇪',
    description: 'The UAE, especially Dubai and Abu Dhabi, has emerged as a modern education destination with international branch campuses and strong global connectivity. It offers students access to a dynamic business environment.',
    quickFacts: [
      'International university branch campuses available',
      'Strategic location connecting Europe, Asia, and Africa',
      'Industry exposure in business, tech, and hospitality',
      'Modern infrastructure and globally connected cities',
      'Multinational student and professional communities',
    ],
  },
  {
    name: 'Japan',
    flag: '🇯🇵',
    description: 'Japan is known for advanced research, innovation, and excellence in engineering and technology education. Students gain high-quality academic training along with exposure to a unique blend of tradition and innovation.',
    quickFacts: [
      'Strong global reputation in engineering and technology',
      'Research-driven universities with advanced facilities',
      'Growing number of English-taught programs',
      'Safe cities and high quality of life',
      'Scholarship opportunities for international students',
    ],
  },
  {
    name: 'Mauritius',
    flag: '🇲🇺',
    description: 'Mauritius offers a safe and multicultural learning environment with growing higher education opportunities and links to international institutions.',
    quickFacts: [
      'English-medium instruction is widely available',
      'Affordable living with quality student life',
      'Emerging destination for business and hospitality studies',
    ],
  },
  {
    name: 'Vietnam',
    flag: '🇻🇳',
    description: 'Vietnam is becoming a strong academic destination with growing international programs, modern campuses, and cost-effective education.',
    quickFacts: [
      'Affordable tuition and living costs',
      'Expanding number of English-taught programs',
      'Strong growth in engineering and technology education',
    ],
  },
  {
    name: 'China',
    flag: '🇨🇳',
    description: 'China hosts leading universities with strong global rankings, advanced research infrastructure, and broad scholarship opportunities.',
    quickFacts: [
      'Top universities with strong STEM research',
      'Wide range of scholarships for international students',
      'Excellent opportunities in technology and innovation fields',
    ],
  },
  {
    name: 'South Korea',
    flag: '🇰🇷',
    description: 'South Korea offers globally recognized education with innovation-driven universities and high demand in technology-focused programs.',
    quickFacts: [
      'Strong global reputation in engineering and technology',
      'Modern campuses with advanced research facilities',
      'Scholarship and exchange opportunities available',
    ],
  },
  {
    name: 'Indonesia',
    flag: '🇮🇩',
    description: 'Indonesia is an emerging study destination with diverse programs, growing international partnerships, and a vibrant student culture.',
    quickFacts: [
      'Affordable tuition options in many institutions',
      'Growing number of international collaborations',
      'Strong programs in business, tourism, and social sciences',
    ],
  },
  {
    name: 'Sri Lanka',
    flag: '🇱🇰',
    description: 'Sri Lanka offers a student-friendly environment with improving higher education standards and cost-effective study opportunities.',
    quickFacts: [
      'Lower overall study and living costs',
      'English widely used in higher education',
      'Developing options for international students',
    ],
  },
  {
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    description: 'Saudi Arabia is expanding rapidly in higher education with modern campuses, strong research investment, and scholarship programs.',
    quickFacts: [
      'Large investment in higher education and research',
      'Strong opportunities in engineering and science',
      'Scholarship pathways for eligible international students',
    ],
  },
  {
    name: 'Kazakhstan',
    flag: '🇰🇿',
    description: 'Kazakhstan is growing as a regional study hub with improving university standards and increasing international student intake.',
    quickFacts: [
      'Affordable education and living costs',
      'Increasing number of English-taught courses',
      'Good regional connectivity across Asia and Europe',
    ],
  },
  {
    name: 'Thailand',
    flag: '🇹🇭',
    description: 'Thailand provides international study options with modern city campuses, affordable costs, and a welcoming culture.',
    quickFacts: [
      'Affordable living and tuition in major cities',
      'International degree programs available',
      'Popular destination for hospitality and business studies',
    ],
  },
];

export default function AsiaCountries() {
  const getCountryId = (name: string) =>
    `asia-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
            Explore Asian Countries
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Study Opportunities Across Asia
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Discover top study destinations in Asia with globally recognized universities, modern infrastructure, and career-focused education.
          </p>
        </div>

        <div className="space-y-12">
          {asiaCountries.map((country, index) => (
            <div
              key={country.name}
              id={getCountryId(country.name)}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-start p-6 md:p-8 rounded-2xl bg-card border border-border scroll-reveal`}
            >
              <div className="w-full lg:w-[36%] rounded-2xl overflow-hidden border border-border">
                <img
                  src={index % 2 === 0 ? singaporeImg : dubaiImg}
                  alt={`${country.name} destination`}
                  className="w-full h-56 md:h-64 object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-4xl">{country.flag}</span>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                    {country.name}
                  </h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {country.description}
                </p>
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Globe className="h-5 w-5 text-primary" />
                  Quick Facts
                </h4>
                <ul className="space-y-3">
                  {country.quickFacts.map((fact, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground text-sm">{fact}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
