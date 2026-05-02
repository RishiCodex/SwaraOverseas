import swedenLeftImg from '@/assets/countries/sweden-left.jpg';
import swedenRightImg from '@/assets/countries/sweden-right.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '145000' },
  { type: 'Living and Accommodation (Indicative)', expense: '102816' },
  { type: 'Airfare to Sweden (Indicative)', expense: '700' },
  { type: 'Visa Fees', expense: '1500' },
];

export default function SwedenCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Sweden
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in SEK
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
                  <td className="py-2.5 px-4 text-center">250016</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={swedenLeftImg}
                alt="Sweden city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={swedenRightImg}
                alt="Sweden flag view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                The economy of Sweden is a developed, export driven economy. The top industries that drive Swedish economy include automobiles,
                chemicals, home goods &amp; appliances, iron &amp; steel, pharmaceuticals, precision equipment and telecommunications.
                Sweden is known to have some large multinationals organizations that are at the forefront of innovation and technology such as
                Ericsson, Volvo, Scanie, Electrolux, SKF, Sandvik, Atlas Copco &amp; IKEA. Top paid professions in Sweden include law, banking &amp; finance,
                education, aviation, management, healthcare &amp; tourism. Sweden performs very well in chief indicators of standard of living such as
                environmental quality, education and skills, work-life balance, health status, jobs and earnings and personal safety.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
