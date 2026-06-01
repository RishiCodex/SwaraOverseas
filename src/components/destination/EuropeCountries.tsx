import { Link } from 'react-router-dom';
import { Globe, CheckCircle, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import europeImg from '@/assets/countries/europe.jpg';
import germanyImg from '@/assets/countries/germany.jpg';
import netherlandsImg from '@/assets/countries/netherlands.jpg';
import swedenImg from '@/assets/countries/sweden.jpg';
import austriaImg from '@/assets/countries/austria.jpg';
import denmarkImg from '@/assets/countries/denmark-new.jpg';
import finlandImg from '@/assets/countries/finland.jpg';
import italyImg from '@/assets/countries/italy.jpg';
import hungaryImg from '@/assets/countries/hungary.jpg';
import switzerlandImg from '@/assets/countries/switzerland.jpg';
import spainImg from '@/assets/countries/spain.jpg';
import lithuaniaImg from '@/assets/countries/lithuania.jpg';
import irelandImg from '@/assets/countries/ireland.jpg';
import cyprusImg from '@/assets/countries/cyprus.jpg';
import maltaImg from '@/assets/countries/malta.jpg';
import russiaImg from '@/assets/countries/russia.jpg';
import belgiumImg from '@/assets/countries/belgium.jpg';
import georgiaImg from '@/assets/countries/georgia.jpg';
import monacoImg from '@/assets/countries/monaco.jpg';
import croatiaImg from '@/assets/countries/croatia.jpg';
import latviaImg from '@/assets/countries/latvia.jpg';
import luxembourgImg from '@/assets/countries/luxembourg.jpg';
import greeceImg from '@/assets/countries/greece.jpg';
import turkeyImg from '@/assets/countries/turkey.jpg';

const flagCodes: Record<string, string> = {
  France: 'fr',
  Germany: 'de',
  Netherlands: 'nl',
  Sweden: 'se',
  Ireland: 'ie',
  Austria: 'at',
  Denmark: 'dk',
  Finland: 'fi',
  Italy: 'it',
  Hungary: 'hu',
  Switzerland: 'ch',
  Spain: 'es',
  Lithuania: 'lt',
  Cyprus: 'cy',
  Malta: 'mt',
  Russia: 'ru',
  Belgium: 'be',
  Georgia: 'ge',
  Monaco: 'mc',
  Croatia: 'hr',
  Latvia: 'lv',
  Luxembourg: 'lu',
  Greece: 'gr',
  Turkey: 'tr',
};

export interface EuropeCountry {
  name: string;
  flag: string;
  description: string;
  quickFacts: string[];
  /** Route slug for full destination page (`/destinations/:slug`). */
  detailSlug: string;
}

export const europeCountries: EuropeCountry[] = [
  {
    name: 'France',
    flag: '🇫🇷',
    detailSlug: 'france',
    description: 'France is home to one of the most prestigious educational systems in the world. No matter what subjects or degrees you wish to pursue, there are plenty of universities and institutions that are a perfect match to your academic pursuits in France.',
    quickFacts: [
      '64 Nobel Laureates and 15 Fields Medals',
      'Post Study Work Visa up to 2 Years (post Masters\' degree)',
      'France is home to 3,500 higher education institutions',
      '4 French universities in top 100 in the world (QS World Rankings 2022)',
      'Affordable tuition fee and living expenses',
    ],
  },
  {
    name: 'Germany',
    flag: '🇩🇪',
    detailSlug: 'germany',
    description: 'Germany is fast becoming one of the most favoured choices for international education with hundreds of thousands of students seeking an entry in German universities. This country offers an unparalleled learning ecosystem known for producing high quality graduates who achieve high employability and better salaries in the global job market.',
    quickFacts: [
      'More than 400 state-recognised institutions of higher education',
      '20,000 different study programmes to choose from',
      'Germany boasts of having over 400,000 international students',
      'Post Study Work Visa up to 1.5 Years',
      'Study in Europe\'s strongest economy',
    ],
  },
  {
    name: 'Netherlands',
    flag: '🇳🇱',
    detailSlug: 'netherlands',
    description: 'With Netherlands hosting students from as many as 160 countries, you can experience an excellent international culture in Dutch universities, which is complemented by an education ecosystem that is student centered and industry oriented at the same time.',
    quickFacts: [
      '9 universities among top 200 in the world (QS World Rankings 2022)',
      'Multicultural country -One in every 10 university students is an international student',
      'Post Study Work Visa up to 1 Year',
      'Amsterdam, the capital city, is among the best student cities worldwide',
      'Over 2000 English taught programs to choose from',
    ],
  },
  {
    name: 'Sweden',
    flag: '🇸🇪',
    detailSlug: 'sweden',
    description: 'With an education system that fosters creativity and emphasizes more on academic pursuits than just achieving higher grades and home to universities that instil ambition, innovation and critical thinking, Sweden is among the most innovative study destinations in the world.',
    quickFacts: [
      'Around 40 universities to study from',
      'Over 900 programs to choose from',
      '6 Swedish universities among world\'s top 200 (QS World Rankings 2022)',
      'Post Study Work Visa up to 1 Year',
      'Capital city of Stockholm is among the best student cities',
    ],
  },
  {
    name: 'Ireland',
    flag: '🇮🇪',
    detailSlug: 'ireland',
    description: 'Ireland is a dynamic, modern country with a young population and one of the fastest-growing economies in the world. Famous for its friendly people, high quality of life, and safety, Ireland is a premier destination for international students seeking world-class degrees taught in English.',
    quickFacts: [
      'Top-ranked universities with globally recognised qualifications',
      'The only native English-speaking nation in the Eurozone',
      'Post-study work visa (up to 2 years) for international graduates',
      'European headquarters for major tech companies like Google, Apple, and Meta',
      'Friendly, welcoming, and safe multicultural environment',
    ],
  },
  {
    name: 'Austria',
    flag: '🇦🇹',
    detailSlug: 'austria',
    description:
      'Our Austria pathway focuses on Vienna-based partners—Modul University, IBS, Webster Vienna Private University and University of Sustainability (Charlotte Fresenius)—for English-friendly private degrees in the Alpine capital.',
    quickFacts: [
      'Partner institutions (Vienna-focused): Modul, IBS, Webster Vienna & Charlotte Fresenius (see destination URLs)',
      'With a thriving industry base and high employment ratio, the opportunities for graduates are many and varied',
      'Austria is widely recognized as one of the most livable countries in the world',
      'English-medium options across private universities; German improves local employability',
      'There are various scholarship opportunities and financial assistance programs for international students',
      'Austria also has one of the lowest crime rates in Europe',
      'Post study work visa of upto 12 months to search for a job',
    ],
  },
  {
    name: 'Denmark',
    flag: '🇩🇰',
    detailSlug: 'denmark',
    description: 'Denmark regularly ranks on lists of most pleasant, safest and happiest places on earth thanks to its high quality of life and per capita income, as well as its advanced education, health care and civil rights. Undertaking an education in Denmark places you right in the centre of this socially developed nation. Denmark is consistently featured on the list of top 10 countries in Europe to study abroad, especially when it comes to the personal development opportunities and the access to higher quality teaching.',
    quickFacts: [
      'The Danes are known to consistently be ranked as the happiest people on the planet',
      'Education for all is a key priority in Denmark in order to ensure growth, welfare and competitiveness',
      'Danish universities and higher education institutions are highly international and offer many programmes in English',
      'Post study work visa for 6 months to search for a job',
      'Denmark\'s location makes it a gateway to other Scandinavian countries and the rest of Europe',
      'The strong welfare state ensures economic equality in society and virtually no corruption and low crime rates',
    ],
  },
  {
    name: 'Finland',
    flag: '🇫🇮',
    detailSlug: 'finland',
    description: 'A country with pristine natural beauty and landscapes, Finland is among Europe\'s most modern and innovative countries. With an education system that is at par with global standards, it is also a popular choice of international students due to the academic reputation of Finnish Universities.',
    quickFacts: [
      '7 universities among top 500 in the world (QS World Rankings 2022)',
      'Post Study Work Visa up to 1 Year',
      'Helsinki – among the most popular student cities',
      'Finland hosts over 20,000 international students',
      '13 universities and 22 universities of applied sciences (UAS) to choose from',
    ],
  },
  {
    name: 'Italy',
    flag: '🇮🇹',
    detailSlug: 'italy',
    description: 'Italy is widely known for being an education hub of Europe and is home to an impressive 40 universities which feature in the QS World University Rankings 2021. But there\'s more to Italy than exceptional education - delicious food to beautiful museums and most importantly the career opportunities.',
    quickFacts: [
      'Home to some of the oldest universities in the world',
      'Cost of living and tuition fees in Italy is budget-friendly',
      'Courses offered in the field of Architecture, Arts, Design and Fashion, Italy is very fluent in the language of Research and Science',
      'Wide offer of courses in English language',
      'Post study work visa of upto 1 year post completion of education',
    ],
  },
  {
    name: 'Hungary',
    flag: '🇭🇺',
    detailSlug: 'hungary',
    description: 'Hungarian higher education has been representing academic excellence for more than 650 years with its first university founded in 1367. Now, there are 65 higher education institutions in Hungary. Hungarian institutions offer more than 500 courses in English, German, French and other languages. The foreign language programmes are of a high standard and tuition fees are very favourable when compared to its competitors.',
    quickFacts: [
      'Students can earn double degrees at many universities through joint degree programmes',
      'Students can combine studies with professional practice by taking an Erasmus internship in Hungary',
      'Globally accepted degrees',
      'Many local and international companies offer internship positions to students',
      'The tuition fee and living costs in Hungary are relatively affordable, compared to most other parts of Europe',
      'Post study work visa of 9 months post completion of education',
    ],
  },
  {
    name: 'Switzerland',
    flag: '🇨🇭',
    detailSlug: 'switzerland',
    description: 'Switzerland has a very innovative educational system. Swiss universities are among the best, not only in Europe but in the entire world. Each year, Switzerland accepts a large influx of international students from all over the world, all aiming to add Swiss higher education degree to their academic careers.',
    quickFacts: [
      'Home of most global sport world bodies, global business corporations and international UN organisations, World Trade Offices, and Hotel and Tourism bodies (IATA etc)',
      '3 Swiss Universities are ranked in top 100 in the world (QS World Rankings 2023)',
      'About 2,60,000 students enrolled at a Swiss higher education institutions',
      'Paid Internship opportunities available for International Students',
    ],
  },
  {
    name: 'Spain',
    flag: '🇪🇸',
    detailSlug: 'spain',
    description: 'A major economic power in Europe, Spain has rapidly become a hub for young, creative talent, with hundreds of start-ups, entrepreneurs boarding on new ventures and growing business industries. With an economical cost of living and unending opportunities to play sports and socialize, Spain is the perfect location for international education.',
    quickFacts: [
      'The Spanish offer of graduates and postgraduates is broad and of very high level. Résumé will earn points with an educational experience in Spain',
      'One of the safest countries in the world and people are very friendly',
      'Spain is about 17% cheaper than Germany and can be more than 30% less than the cost of living in France. Reasonable transportation cost',
      'Going to university at undergraduate or post-graduate level boosts job prospects',
    ],
  },
  {
    name: 'Lithuania',
    flag: '🇱🇹',
    detailSlug: 'lithuania',
    description: 'Lithuania is a modern northern European country and a member of the European Union. Foreigners are welcome and English is a widely spoken language in Lithuania. Lithuania is a country of the fastest and cheapest internet connection in the European Union. Lithuanian institutions offer over 500 study programmes taught in English or Russian which are Internationally recognized.',
    quickFacts: [
      'International students are eligible to apply for Lithuanian state scholarships',
      'The cost of living in Lithuania is cheaper than 54 percent of the countries in the world',
      'Lithuanian people are known for their welcoming, friendly attitudes and it is the easiest country in the Schengen Area to get a visa from',
      'Lithuanian grants students the right to work up to 20 hours a week with education',
      'Post study work visa of upto 15 months to search for a job',
    ],
  },
  {
    name: 'Cyprus',
    flag: '🇨🇾',
    detailSlug: 'cyprus',
    description: 'Cyprus is an island divided into northern and southern parts. Cyprus is one of the largest islands in the Mediterranean Sea, located in the south of Turkey. Studying in Cyprus may be interesting for many students, as in addition to the well-ranked universities in the country, the cost of studying in Cyprus is also very affordable. Cyprus provides a great opportunity for students to study in different fields such as medical, paramedical, finance, art, and music fields.',
    quickFacts: [
      'More than 25,000 students to choose study in Cyprus',
      'Top-notch quality of education at a reasonable cost, Bachelor and Master\'s degree in Cyprus is recognized world-wide',
      'Scholarships for international students that cover up to forty percent of tuition fees',
      'Plethora of opportunities for career-growth',
      'English is the official language of Cyprus',
    ],
  },
  {
    name: 'Malta',
    flag: '🇲🇹',
    detailSlug: 'malta',
    description: 'Malta has a rich history that dates to prehistory, it has a modern outlook and has stepped up to the times and kept pace with the world, not just in terms of overall outlook. International students who choose to study abroad in Malta are guaranteed of quality education through self-awareness, combined with world recognition.',
    quickFacts: [
      'Top-notch quality of education at a reasonable cost',
      'Plethora of opportunities for career-growth',
      'Roughly 90% of the population speak English and Malta is a popular destination for students seeking English language courses in Europe',
      'More than 200 courses are offered in Malta',
      'Popular courses in field of agriculture, forestry and fishery, education and teaching and tourism and leisure, Social and behavioural sciences, Transport and logistics',
    ],
  },
  {
    name: 'Russia',
    flag: '🇷🇺',
    detailSlug: 'russia',
    description:
      'Our Russia pathway lists National Research Nuclear University (MEPhI) and Synergy University in Moscow — nuclear/engineering prestige alongside a large private multidisciplinary network for internationally minded students.',
    quickFacts: [
      'Partner campuses: MEPhI (mephi.ru) and Synergy University (synergyuniversity.com), both Moscow-based',
      'Courses for education in English',
      'Campuses and labs with a focus on technology',
      'International students\' adaptation programmes',
      'Student advantages',
    ],
  },
  {
    name: 'Belgium',
    flag: '🇧🇪',
    detailSlug: 'belgium',
    description:
      'Our Belgium pathway features University of Antwerp, Thomas More (Antwerp), UCLL (Leuven), UBI Business School (Brussels) and Brussels College (Zaventem)—covering research, universities of applied sciences and specialised management training across Flanders and the capital region.',
    quickFacts: [
      'Partner institutions: UA, Thomas More, UCLL, UBI and Brussels College (see destination page for URLs)',
      'Multiple instruction languages',
      'A favourable environment for international students',
      'The price of living and attending school in Belgium',
    ],
  },
  {
    name: 'Georgia',
    flag: '🇬🇪',
    detailSlug: 'georgia',
    description: 'Georgia, despite its relatively small size, offers a unique and enriching environment for studying. It is emerging in the limelight of the academic sphere as a promising place of interest for impressions of international students intent on fulfilling their aspiration for acquiring knowledge and higher learning.',
    quickFacts: [
      'Partner campuses include DTMU (Rustavi), Caucasus University, TMA, IBSU, Batumi Medical, GRUNI, SEU Georgian National University, Alte and Webster Georgia',
      'Low tuition fees and a lower cost of living',
      'Programs taught in English',
      'Emerging destination for higher education',
      'Straightforward visa procedures',
    ],
  },
  {
    name: 'Monaco',
    flag: '🇲🇨',
    detailSlug: 'monaco',
    description:
      'Our Monaco pathway features the International University of Monaco (monaco.edu)—an English-medium business school specialising in finance, luxury, marketing and management on the French Riviera, within a global hub for banking, events and premium sectors.',
    quickFacts: [
      'Partner pathway: International University of Monaco — www.monaco.edu',
      'English-taught bachelor and graduate programmes with small cohort sizes',
      'French Riviera base with strong finance, luxury hospitality and international business links',
      'Visa and residence steps typically coordinated with French/Monaco authorities via the institution',
      'French is the official language of the Principality; English and Italian widely used',
    ],
  },
  {
    name: 'Croatia',
    flag: '🇭🇷',
    detailSlug: 'croatia',
    description:
      'Our Croatia pathway highlights the University of Dubrovnik (unidu.hr)—a public Adriatic institution offering ECTS-aligned degrees in nautical science, maritime business, economics, ICT and tourism-related fields against a UNESCO World Heritage coastline.',
    quickFacts: [
      'Partner pathway: University of Dubrovnik — www.unidu.hr',
      'English-taught and Croatian-language options (program dependent)',
      'Post Study Work Visa up to 1 Year',
      'University of Dubrovnik is a public institution; visas and enrolment coordinated through admissions',
      'Part-time work opportunities available for international students',
    ],
  },
  {
    name: 'Latvia',
    flag: '🇱🇻',
    detailSlug: 'latvia',
    description: 'Nestled on the shores of the Baltic Sea, Latvia is a country of lush green forests, vibrant cities, and a welcoming spirit, making it an exceptional destination for international students. Latvia is a captivating country that serves as a cultural crossroads between Eastern and Western Europe. As a member of the European Union (EU) and the Schengen Area, it offers students a gateway to explore the continent with ease. Its capital, Riga, is a UNESCO World Heritage site celebrated for its breathtaking Art Nouveau architecture and a lively, safe urban environment perfect for student life.',
    quickFacts: [
      'The higher education system is aligned with the European Credit Transfer and Accumulation System (ECTS)',
      'Partner pathways include Turiba University and Baltic International Academy (Riga).',
      'The academic year runs from September to June, divided into two semesters. Most universities have a primary intake in the autumn and a secondary one in the spring',
      'International students are permitted to work part-time up to 20 hours per week',
    ],
  },
  {
    name: 'Luxembourg',
    flag: '🇱🇺',
    detailSlug: 'luxembourg',
    description: 'Luxembourg is an exceptional study destination for students seeking high-quality education in an international and multicultural environment. Known as one of Europe\'s most cosmopolitan countries, Luxembourg offers a unique blend of languages, cultures, and global opportunities, making it an ideal place for international students. Despite its small size, Luxembourg is home to a dynamic higher education system that emphasizes research, innovation, and industry collaboration—particularly in finance, technology, and European governance. The country\'s universities and specialized institutions offer programs aligned with international standards and are often taught in English, French, or German. Luxembourg\'s strategic location at the heart of Europe allows students to easily travel across neighbouring countries like France, Germany, and Belgium, enriching their academic and cultural experiences.',
    quickFacts: [
      'Luxembourg is a major global financial services hub, particularly for investment funds and private banking',
      'The Luxembourg School of Business is the only accredited graduate business school in Luxembourg',
      'English Taught Programs available',
      'Strong ties to global industries, especially finance, technology, and EU institutions',
      'Safe and welcoming environment with part-time work options for students',
      'Central European location — easy access to major cities and countries',
    ],
  },
  {
    name: 'Greece',
    flag: '🇬🇷',
    detailSlug: 'greece',
    description: 'Greece is an increasingly popular European study destination offering a mix of quality education and affordable costs for international students. With ancient history, vibrant modern cities, and a growing number of English taught programs, it appeals to students from a wide range of academic backgrounds. Greece offers recognised bachelor\'s and master\'s degrees across public universities and private institutions in fields such as humanities, tourism, shipping, business, engineering, and health sciences. Many institutions provide programs in English specifically designed for international students, especially in areas like archaeology, history, and medicine.',
    quickFacts: [
      'Comparatively low tuition fees and living costs',
      'Public universities and multiple higher education institutions are part of the European Higher Education Area (Bologna process)',
      'Seven Greek universities featured in the QS global rankings 2026',
      '1 year Post-study options include job-search or work-related residence permits',
      'International students can typically work part-time during studies up to 20 hours per week',
      'Government and university-level scholarships and fee reductions are available for international students',
    ],
  },
  {
    name: 'Turkey',
    flag: '🇹🇷',
    detailSlug: 'turkiye',
    description: 'Türkiye is an emerging global study destination known for its quality education, affordability, and rich cultural heritage. Located between Europe and Asia, it offers students a unique blend of international exposure and traditional values. With over 200 universities and a wide range of English-taught programs, students have diverse academic options to choose from. The country provides modern campuses, a vibrant student lifestyle, and a safe, welcoming environment. Additionally, the cost of living is relatively low compared to many Western countries.',
    quickFacts: [
      'Over 208 state-recognized universities',
      'More than 45,000 study programs to choose from',
      'Uses ECTS credit system for global recognition',
      'English-taught programs',
      'Affordable tuition fees and cost of living',
      'Strategic location bridging Europe and Asia',
      'Post Study Work Visa up to 1 Years',
      'Safe, welcoming, and student-friendly environment',
    ],
  },
];

const europeCountryImages: Record<string, string> = {
  France: europeImg,
  Germany: germanyImg,
  Netherlands: netherlandsImg,
  Sweden: swedenImg,
  Ireland: irelandImg,
  Austria: austriaImg,
  Denmark: denmarkImg,
  Finland: finlandImg,
  Italy: italyImg,
  Hungary: hungaryImg,
  Switzerland: switzerlandImg,
  Spain: spainImg,
  Lithuania: lithuaniaImg,
  Cyprus: cyprusImg,
  Malta: maltaImg,
  Russia: russiaImg,
  Belgium: belgiumImg,
  Georgia: georgiaImg,
  Monaco: monacoImg,
  Croatia: croatiaImg,
  Latvia: latviaImg,
  Luxembourg: luxembourgImg,
  Greece: greeceImg,
  Turkey: turkeyImg,
};

const defaultEuropeImage = europeImg;
const hideKnowMoreFor = new Set([
  'Italy',
  'Hungary',
  'Spain',
  'Lithuania',
  'Russia',
  'Belgium',
  'Croatia',
  'Latvia',
  'Luxembourg',
]);

export default function EuropeCountries() {
  const getCountryId = (name: string) =>
    `europe-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section className="section-padding bg-background" id="europe-countries">
      <div className="container-custom">
        <div className="text-center mb-12">
          <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
            Explore European Countries
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Study Opportunities Across Europe
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            Discover top study destinations in Europe with globally recognised universities, English-taught programmes, and strong career pathways—whether you are from the continent or applying from abroad.
          </p>
        </div>

        <div className="space-y-12">
          {europeCountries.map((country, index) => (
            <div
              key={country.name}
              id={getCountryId(country.name)}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-start p-6 md:p-8 rounded-2xl bg-card border border-border scroll-reveal scroll-mt-32`}
            >
              <div className="w-full lg:w-[36%] rounded-2xl overflow-hidden border border-border">
                <img
                  src={europeCountryImages[country.name] ?? defaultEuropeImage}
                  alt={`${country.name} study destination`}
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
