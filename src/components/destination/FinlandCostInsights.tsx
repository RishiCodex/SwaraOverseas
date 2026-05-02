import finlandLeftImg from '@/assets/countries/finland-left.jpg';
import finlandRightImg from '@/assets/countries/finland-right.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '10000' },
  { type: 'Living and Accommodation (Indicative)', expense: '10000' },
  { type: 'Airfare to Finland (Indicative)', expense: '570' },
  { type: 'Visa Fees', expense: '350' },
];

export default function FinlandCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Finland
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
                  <td className="py-2.5 px-4 text-center">20920</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={finlandLeftImg}
                alt="Finland city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={finlandRightImg}
                alt="Finland city view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Finland has a highly industrialized economy with services being the largest sector followed by manufacturing and refining. Electronics, Machinery, Automobiles, Forest &amp; Energy are some of the largest industries in Finland. Career prospects are bright in the areas of Software Engineering, Nursing, Early Childhood Teaching, Accounting, Medicine &amp; Law. Finland is a member of The United Nations, The Council of Europe and the World Trade Organization. Finland is also a top performer in many metrics of performance such as education, economic competitiveness, quality of life and human development.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
