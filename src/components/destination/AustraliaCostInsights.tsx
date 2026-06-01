import australiaImg from '@/assets/countries/australia.jpg';
import australiaRightImg from '@/assets/destination/australia-right-bridge.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '35000' },
  { type: 'Living and Accommodation', expense: '29710' },
  { type: 'Airfare to Australia (Indicative)', expense: '2000' },
  { type: 'Visa Fees', expense: '2000' },
];

export default function AustraliaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Australia
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in AUD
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
                  <td className="py-2.5 px-4 text-center">68710</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={australiaImg}
                alt="Australia city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={australiaRightImg}
                alt="Students in Australia"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Australia, the 12th-largest economy, is one of the wealthiest Asia-Pacific nations. After having
                enjoyed over two decades of economic expansion, Australia has become internationally competitive in
                financial and insurance services, technologies, and high-value-added manufactured goods. International
                students can look forward to high remuneration career prospects such as Medicine &amp; Healthcare, Finance,
                IT, Mining &amp; other Engineering Trades, Teaching &amp; Social Work. Australia enjoy one of the highest
                standards of living in the world owing to a robust economy and a high employment rate with good quality
                of jobs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
