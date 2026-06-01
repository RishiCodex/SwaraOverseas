import { Link } from 'react-router-dom';
import { Globe, CheckCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import singaporeImg from '@/assets/countries/singapore.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import malaysiaImg from '@/assets/countries/malaysia.png';
import vietnamImg from '@/assets/countries/vietnam.png';
import southKoreaImg from '@/assets/countries/south-korea.png';
import chinaImg from '@/assets/countries/china.png';
import mauritiusImg from '@/assets/countries/mauritius.png';
import thailandImg from '@/assets/countries/thailand.png';
import saudiArabiaImg from '@/assets/countries/saudi-arabia.png';
import japanImg from '@/assets/countries/japan.png';
import indonesiaImg from '@/assets/countries/indonesia.png';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import sriLankaImg from '@/assets/countries/sri-lanka.png';

export interface AsiaCountry {
  name: string;
  flag: string;
  description: string;
  quickFacts: string[];
  /** Route slug for the full destination page (`/destinations/:slug`). */
  detailSlug: string;
}

export const asiaCountries: AsiaCountry[] = [
  {
    name: 'Singapore',
    flag: '🇸🇬',
    detailSlug: 'singapore',
    description: 'Study in Singapore to experience one of the best education systems in the world, to earn a globally recognized qualification from high ranked institutions and to experience a multicultural society with a very high quality of life.',
    quickFacts: [
      'Ranked as the second-best country to live and work in, according to an HSBC ranking in 2019',
      '2 universities ranked among the top 20 in the world',
      'One of the financial capitals of the world',
      'Institutions affiliated with top international universities in the USA, the UK, Canada & Australia',
      'Transfer opportunities to parent campus',
    ],
  },
  {
    name: 'Malaysia',
    flag: '🇲🇾',
    detailSlug: 'malaysia',
    description: 'With natural attractions, rich culture and gorgeous scenery, Malaysia attracts people from all over the world. The country has a unique combination of ancient and modern architecture, inspired by their mix of cultures and ethnicities. Its location makes it the perfect destination for any international student looking for a new experience for their studies and has progressively emerged as one of the prominent student destinations in Asia. Home to many international Universities, it is well-known for providing quality education at inexpensive costs as well as simpler visa and immigration procedures thus attracting students from across the globe.',
    quickFacts: [
      '8 Malaysian universities in the 2023 QS World University ranking top 500',
      'Malaysia is an increasingly popular place to get tertiary education with more than 95,000 international students from over 100 countries studying in Malaysia',
      'Affordable cost of living and cost of education',
      'Home to many foreign Universities',
      'Scholarship opportunities for International students',
    ],
  },
  {
    name: 'UAE',
    flag: '🇦🇪',
    detailSlug: 'dubai',
    description: 'Study in the UAE to explore a rapidly growing education hub that blends academic excellence with cultural diversity. With globally recognized universities, state-of-the-art infrastructure, and a dynamic lifestyle, the UAE offers an ideal environment for international students aiming for a quality education and global exposure.',
    quickFacts: [
      'Ranked among the top education hubs in the Middle East',
      'Home to international branch campuses of globally renowned universities',
      'Affordable tuition fees and living costs compared to Western countries',
      'Strategic location connecting Asia, Europe, and Africa',
      'Excellent internship and job opportunities in sectors like business, IT, and tourism',
      'Safe and modern cities with high quality of life',
    ],
  },
  {
    name: 'Japan',
    flag: '🇯🇵',
    detailSlug: 'japan',
    description: 'Japan is renowned for its excellent education system and is one of the top-performing country in reading literacy, math and sciences. Excellent safety, accessibility, and high quality of life standards make Japan a top location for students. Studying abroad in Japan means that the students will further studies in a well-rounded education system, experience a unique new culture, and gain a more international perspective. Japan is a popular study abroad destination and offers many advantages for students. International students in Japan can engage with Japanese culture, cuisine, and language. Japan is widely considered a safe country for students, with efficient public transportation.',
    quickFacts: [
      '1st City GDP (USD 1.8 Trill.)',
      '76% of foreign companies\' HQs',
      '3rd Global power City Index 2017',
      '4th Global City Ranking 2017',
      'Tokyo is among the best student cities (QS 2019)',
      'Most extensive, dependable, and affordable transport system in the world',
    ],
  },
  {
    name: 'Mauritius',
    flag: '🇲🇺',
    detailSlug: 'mauritius',
    description: 'Mauritius is a located in the Indian Ocean which is best known for its white beaches, reefs and fascinating forests. It is one of the best countries to pursue an education at an affordable price in South Asia. The country has developed one of the finest education systems that have led to students enrolling in universities from various parts of the world. It provides world-class and internationally recognised education followed by affordable living costs for international students.',
    quickFacts: [
      'International Students can work part time for 20 hours per week',
      'It has carved a reputation of being socially, economically and politically stable',
      'Plethora of opportunities for career-growth',
    ],
  },
  {
    name: 'Vietnam',
    flag: '🇻🇳',
    detailSlug: 'vietnam',
    description: 'Vietnam is known for its rigorous curriculum that is deemed competitive for students. Vietnam is the home to many world heritage sites recognized by UNESCO. Vietnam is known for its endless natural beauty and its famous attraction. Vietnam\'s economy is growing steadily at near 7% which will make it fastest growing markets in the world. Vietnam offers a variety of programs while the student will study in a multi- cultural environment',
    quickFacts: [
      'Increasing economic growth creates strong demand in Manpower resources',
      'One of the safest countries and is among the 11 world countries those are free from conflict',
      'Cost of Living and Tuition fee is much affordable compared to study in Australia and UK',
      'Degrees are globally recognised',
    ],
  },
  {
    name: 'China',
    flag: '🇨🇳',
    detailSlug: 'china',
    description: 'The number of higher education institutions in China has doubled in the last decade, and there are almost 3,000 institutions now. 6 Chinese universities rank within the top 100 as per the QS World University Rankings 2021. Overall, 40 Chinese institutions received a ranking. China has also made numerous partnerships with renowned, reputed universities of the UK and the U.S.',
    quickFacts: [
      '6 of Chinese Universities are ranked in top 100 in the world (QS World Rankings 2023)',
      'Due to its growing economy over the past three decades numerous Fortune 500 companies are based in China',
      '500,000 international students studying at Chinese universities',
      'Tuition fees is almost 5 times lower than the UK or the US Universities',
      'Popular courses in field of Engineering, Computer Science, International Business, MBA, Medicine to Chinese Language, Calligraphy, and Martial Arts',
    ],
  },
  {
    name: 'South Korea',
    flag: '🇰🇷',
    detailSlug: 'south-korea',
    description: 'Study in South Korea to get the world-class education at the most affordable cost and experience the perfect blend of innovation and rich-traditional culture. The country is safe and student friendly. Apart from providing numerous scholarships, the country is offering a plethora of job opportunities to international students. International students can work unlimited hours during holidays to aid their studies.',
    quickFacts: [
      'Partner campuses include Woosong, Kyungdong, Catholic Kwandong, Korean Bible, Kangwon National, Hanil, aSSIST, Kimpo, Jangan & Le Cordon Bleu-Sookmyung Seoul',
      'Highly affordable tuition fees and living expenses.',
      'Ranked as one of the leading OECD countries for academic achievement and competitiveness.',
      'Stands high in the global index of cognitive skills and educational attainment rankings.',
      'You can work up to 20 hours per week and indefinite/unlimited hours during holidays.',
      'Known as the Hub of innovative and advanced technology.',
      'Learn Korean Language free or at negligible cost.',
    ],
  },
  {
    name: 'Indonesia',
    flag: '🇮🇩',
    detailSlug: 'indonesia',
    description:
      "Our Indonesia pathway features Deakin University Lancaster University Indonesia (DLI)—a joint campus combining Deakin and Lancaster academic standards with an English-medium experience in Southeast Asia, supported by Indonesia's vibrant culture and lower living costs than many Western destinations.",
    quickFacts: [
      'Partner pathway: Deakin University Lancaster University Indonesia (DLI) — www.dli.ac.id',
      'Affordable tuition fees and a low cost of living - ideal for budget-conscious students',
      'Home to vibrant cultural cities like Jakarta, Yogyakarta, and Bandung',
      'Internship and research opportunities in fields such as marine biology, environmental science, and social development',
      'Opportunity to learn Bahasa Indonesia and immerse yourself in one of the world\'s most diverse cultures',
      'Strategic location in Southeast Asia, offering easy access to other ASEAN countries',
      'Expanding academic partnerships with universities in Europe, the USA, and Australia',
    ],
  },
  {
    name: 'Sri Lanka',
    flag: '🇱🇰',
    detailSlug: 'sri-lanka',
    description: 'Sri Lanka is an emerging study destination in South Asia, offering a unique combination of academic opportunities, cultural heritage, and affordability. With a growing number of internationally aligned universities, the country is steadily gaining recognition among international students. It provides an academically enriching environment in a naturally beautiful and welcoming setting.',
    quickFacts: [
      'Partner pathways including Curtin (Colombo), Edith Cowan (Colombo Campus) and SLIIT (Malabe)',
      'Affordable tuition and living costs for international students',
      'English widely used as the primary language of instruction',
      'Home to institutions offering globally accepted qualifications',
      'Experience rich cultural diversity in a scenic island nation',
    ],
  },
  {
    name: 'Saudi Arabia',
    flag: '🇸🇦',
    detailSlug: 'saudi-arabia',
    description: 'Saudi Arabia is rapidly emerging as a global education destination, driven by innovation, economic diversification, and academic excellence. With significant investment in education under Vision 2030, the country offers modern campuses, cutting-edge research facilities, and a supportive environment for international students. Studying here provides exposure to a dynamic blend of cultural heritage and forward-thinking development.',
    quickFacts: [
      'Fast-growing education hub in the Middle East',
      'Government-funded scholarships and attractive support for international students',
      'Partner pathways including Batterjee Medical College (Jeddah) and Istituto Marangoni (Riyadh)',
      'Advanced research infrastructure and STEM-focused programs',
      'Safe, culturally rich, and increasingly international student-friendly',
    ],
  },
  {
    name: 'Kazakhstan',
    flag: '🇰🇿',
    detailSlug: 'kazakhstan',
    description: 'A short description on Study in Kazakhstan: Kazakhstan is budding study abroad destination among international students especially popular for MBBS/medicine programs with English-medium instruction. It hosts Multicultural society with more than 28,000 international students already studying because of its universities offering Modern Infrastructure with well-equipped labs, libraries, and campuses with strong government investment in higher education. Kazakhstan is again favourable because it does not require entrance exams in most cases, has simple documentation, and has student-friendly visa policies all offered at a very affordable Tuition fees and living expenses.',
    quickFacts: [
      'Affordable cost of living and cost of education',
      'Cost-effective but quality education',
      'Kazakhstan is especially popular for MBBS/medicine programs with English-medium instruction',
      'Many universities are recognized by WHO, UNESCO, NMC (India), and other global councils',
      'No entrance exams in most cases, simple documentation, and student-friendly visa policies',
    ],
  },
  {
    name: 'Thailand',
    flag: '🇹🇭',
    detailSlug: 'thailand',
    description: 'Thailand has fast emerged as a hub for international education in Asia, offering a mix of world-class programs at affordable costs, and feel of a vibrant cultural. With universities focusing on global standards, students benefit from strong academics and a welcoming environment.',
    quickFacts: [
      '170+ higher education institutions.',
      'Affordable tuition fees & living costs compared to Western countries.',
      'Cost of living as low as $20/day',
      'Partner pathways include Shinawatra University (Bang Toei) and Le Cordon Bleu Dusit (Bangkok).',
      'Strategic location in Asia with global connectivity.',
      'Many Thai Universities are ranked among Top #1000 by QS world Ranking.',
    ],
  },
];

const flagCodes: Record<string, string> = {
  Singapore: 'sg',
  Malaysia: 'my',
  UAE: 'ae',
  Japan: 'jp',
  Mauritius: 'mu',
  Vietnam: 'vn',
  China: 'cn',
  'South Korea': 'kr',
  Indonesia: 'id',
  'Sri Lanka': 'lk',
  'Saudi Arabia': 'sa',
  Kazakhstan: 'kz',
  Thailand: 'th',
};

export default function AsiaCountries() {
  const getCountryId = (name: string) =>
    `asia-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const hideKnowMoreFor = new Set([
    'Thailand',
    'Kazakhstan',
    'Saudi Arabia',
    'Sri Lanka',
    'Indonesia',
  ]);

  const countryImages: Record<string, string> = {
    Singapore: singaporeImg,
    Malaysia: malaysiaImg,
    UAE: dubaiImg,
    Vietnam: vietnamImg,
    'South Korea': southKoreaImg,
    China: chinaImg,
    Mauritius: mauritiusImg,
    Thailand: thailandImg,
    'Saudi Arabia': saudiArabiaImg,
    Japan: japanImg,
    Indonesia: indonesiaImg,
    Kazakhstan: kazakhstanImg,
    'Sri Lanka': sriLankaImg,
  };

  return (
    <section className="py-6 md:py-8 bg-background">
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

        <div className="space-y-6 md:space-y-8">
          {asiaCountries.map((country, index) => (
            <div
              key={country.name}
              id={getCountryId(country.name)}
              className={`scroll-mt-32 md:scroll-mt-36 flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-start p-6 md:p-8 rounded-2xl bg-card border border-border scroll-reveal`}
            >
              <div className="w-full lg:w-[36%] rounded-2xl overflow-hidden border border-border">
                <img
                  src={countryImages[country.name] || singaporeImg}
                  alt={`${country.name} destination`}
                  className="w-full h-56 md:h-64 object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-4">
                  {flagCodes[country.name] ? (
                    <img
                      src={`https://flagcdn.com/w80/${flagCodes[country.name]}.png`}
                      alt={`${country.name} flag`}
                      className="w-10 h-7 object-cover rounded shadow-sm border border-border shrink-0"
                    />
                  ) : (
                    <span className="text-4xl">{country.flag}</span>
                  )}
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
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/book-counseling">Enquire Now</Link>
                  </Button>
                  {!hideKnowMoreFor.has(country.name) && (
                    <Button variant="ghost" size="sm" className="text-primary hover:text-primary/90 gap-0.5 px-2 h-9" asChild>
                      <Link to={`/destinations/${country.detailSlug}`} className="inline-flex items-center font-medium">
                        Know More
                        <ChevronRight className="h-4 w-4 shrink-0" aria-hidden />
                      </Link>
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
