import chinaInsightsLeftImg from '@/assets/countries/china-insights-left-v2.png';
import chinaInsightsRightImg from '@/assets/countries/china-insights-right.png';

const costRows = [
  { type: 'Annual tuition fees (Indicative)', value: '45000' },
  { type: 'Annual living expenses (Indicative)', value: '30000' },
  { type: 'Airfare to China (Indicative)', value: '4000' },
  { type: 'Visa Fees', value: '2500' },
  { type: 'Application Fees', value: '3000' },
];

export default function ChinaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in China
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">Annual Expenses in CNY</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.value}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">84500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={chinaInsightsLeftImg}
                alt="China city skyline"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={chinaInsightsRightImg}
                alt="Asian university destination"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                China is one of the world&apos;s largest and fastest-evolving economies, creating strong demand across
                technology, manufacturing, finance, logistics, and international trade. Students gain access to a
                large business ecosystem, innovation-led industries, and cross-border opportunities with multinational
                companies. Cities with major industrial and commercial hubs offer exposure to internships, practical
                learning, and career pathways in engineering, IT, business, and applied research.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
