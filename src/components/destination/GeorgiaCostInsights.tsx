import georgiaLeftImg from '@/assets/countries/georgia-left.png';
import georgiaRightImg from '@/assets/countries/georgia-right.png';

const costRows = [
  { type: 'Tuition Fees for One Year (Indicative)', expense: '3000' },
  { type: 'Living and Accommodation (Indicative)', expense: '2200' },
  { type: 'Airfare to France (Indicative)', expense: '100' },
  { type: 'Visa Fees', expense: '20' },
];

export default function GeorgiaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Georgia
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
                  <td className="py-2.5 px-4 text-center">5320</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={georgiaLeftImg}
                alt="Georgia city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={georgiaRightImg}
                alt="Georgia city skyline"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Georgia, strategically positioned at the crossroads of Europe and Asia, presents a wealth of career opportunities across diverse sectors.
                The nation has undergone significant economic growth, drawing foreign investments and nurturing a business-friendly atmosphere.
                Key contributors to its thriving economy include tourism, energy, information technology, agriculture, and logistics.
                Georgia&apos;s dedication to education and research is evident in its universities and research institutions, offering avenues for academic and research careers.
                As the economic landscape evolves, professionals exploring Georgia can discover a dynamic job market with diverse prospects,
                making it an attractive destination for career growth and development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
