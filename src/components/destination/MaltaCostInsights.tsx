import maltaLeftImg from '@/assets/countries/malta-left.png';
import maltaRightImg from '@/assets/countries/malta-right.png';

const costRows = [
  { type: 'Annual tuition fees (indicative)', expense: '35000' },
  { type: 'Living and Accommodation (indicative)', expense: '5393' },
  { type: 'Application Fees (indicative)', expense: '350' },
  { type: 'Air Fare (indicative)', expense: '353' },
];

export default function MaltaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Malta
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in €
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
                  <td className="py-2.5 px-4 text-center">41096</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={maltaLeftImg}
                alt="Malta city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={maltaRightImg}
                alt="Graduate student in Malta"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Malta is ranked as one of the fastest growing economies in the European Union. The country&apos;s economy is highly industrialized, and service based.
                Malta has ample of work opportunities. Students can work part time for 20 hours per week while studying in Malta.
                Malta&apos;s economy is diverse but specific industries stand out for offering abundant part-time opportunities to students which include sectors like tourism and hospitality, iGaming industry,
                social media management and many more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
