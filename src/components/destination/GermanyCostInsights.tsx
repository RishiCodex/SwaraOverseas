import germanyLeftImg from '@/assets/countries/germany-left.jpg';
import germanyRightImg from '@/assets/countries/germany-right.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '10000' },
  { type: 'Living and Accommodation (Indicative)', expense: '11904' },
  { type: 'Airfare to Germany (Indicative)', expense: '300' },
  { type: 'Visa Fees', expense: '75' },
];

export default function GermanyCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Germany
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
                  <td className="py-2.5 px-4 text-center">21583</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={germanyLeftImg}
                alt="Germany city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={germanyRightImg}
                alt="Germany town view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                A founding member of the European Union, Germany is one of the most powerful and influential economies in the world and is the largest manufacturing economy in Europe.
                German companies such as Siemens, Volkswagen, BMW, Daimler &amp; Allianz are known to be global leaders and have a world-wide network of branches.
                Leading sectors looking for international professionals include chemicals, engineering, electronics, IT, machinery, automobiles &amp; manufacturing.
                Areas with high growth prospects include telecommunication, high-tech manufactured products, automotive industry, banking &amp; finance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
