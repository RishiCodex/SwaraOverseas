import austriaLeftImg from '@/assets/countries/austria-left.jpg';
import austriaRightImg from '@/assets/countries/austria-right.jpg';

const costRows = [
  { type: 'Tuition Fees for One Year (Indicative)', expense: '10000' },
  { type: 'Living and Accommodation (Indicative)', expense: '9000' },
  { type: 'Airfare to Austria (Indicative)', expense: '350' },
  { type: 'Visa Fees', expense: '160' },
];

export default function AustriaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Austria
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
                  <td className="py-2.5 px-4 text-center">19510</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={austriaLeftImg}
                alt="Austria city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={austriaRightImg}
                alt="Students in Austria"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Austria offers a simple work permit system compared to other European countries. The country&apos;s job market is dominated by medium-sized businesses, as opposed to much of Europe, where the market is dominated by large businesses. Austria has a high minimum wage of EUR 1,500 per month as of February 2023, for all sectors and Austrians make an average of EUR 48,317 a year. Austria releases a list of jobs with a scarcity each year. Some of the professions which have a scarcity in the nation as of February 2023 are Power Engineers, Mechanical Engineers, Chemical Engineers, Cost Accountants, Specialists in Business Administration, Welders and Cutting Torch Operators, Floor and Wall Tilers, Chefs, Hotel Staff Members, Physicians and Medical Technologists.
                Anaesthesiology &amp; Intensive care medicine - Cardiology - Dermatology &amp; Venerology - Endodontic - Gastroenterology
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
