import switzerlandLeftImg from '@/assets/countries/switzerland-left.jpg';
import switzerlandRightImg from '@/assets/countries/switzerland-right.jpg';

const costRows = [
  { type: 'Tuition fees (indicative)', expense: '72950' },
  { type: 'Living expenses (indicative)', expense: '15049' },
  { type: 'Airfare to Switzerland (Indicative)', expense: '539' },
  { type: 'Application fees', expense: '500' },
];

export default function SwitzerlandCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Switzerland
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in CHF
                  </th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.expense}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">89038</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={switzerlandLeftImg}
                alt="Switzerland city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={switzerlandRightImg}
                alt="Switzerland flag view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Switzerland is one of the world&apos;s richest countries with a strong economy. The finance and banking sector of the country generates more than 10% of the country&apos;s GDP.
                Students can find finance-related jobs in Zurich and pharmaceutical vacancies in Basel. The country is dominated by the service sector.
                It has a thriving tourism industry with hospitality jobs available throughout the country. Over 99% businesses of Switzerland are small and medium sized enterprises,
                but it has a number of multinational companies too such as Holcim, Adecco, Nestle, Novartis, etc.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
