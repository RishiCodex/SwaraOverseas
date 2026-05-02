import denmarkLeftImg from '@/assets/countries/denmark-left.jpg';
import denmarkRightImg from '@/assets/countries/denmark-right.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '11000' },
  { type: 'Living and Accommodation (Indicative)', expense: '12000' },
  { type: 'Airfare to Denmark (Indicative)', expense: '550' },
  { type: 'Visa Fees', expense: '70' },
];

export default function DenmarkCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Denmark
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in EUR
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
                  <td className="py-2.5 px-4 text-center">23620</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={denmarkLeftImg}
                alt="Denmark city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={denmarkRightImg}
                alt="Denmark city view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                The employment rate in Denmark has risen over the past few years, making it one of the highest in Europe in 2021. Similar to other developed countries, Denmark had an increase in the number of employed persons during the past ten years and was predicted to surpass 2.9 million in 2022. Some of the essential phrases that describe the Danish labour market include flexibility, security, flat hierarchical structures, and a team-oriented mindset. In general, the so-called Danish model, also known as the flexicurity model, combines social security and active labour market policies with high levels of employment mobility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
