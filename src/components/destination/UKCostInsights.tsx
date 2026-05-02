import ukImg from '@/assets/countries/uk.jpg';

const ukCollageSecondImg = '/universities/uk-collage-secondary.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)*', expense: '15000' },
  { type: 'Living and Accommodation', expense: '10539' },
  { type: 'Visa Fees', expense: '524' },
  { type: 'Immigration Health Surcharge/National Health Surcharge', expense: '1164' },
  { type: 'Airfare from India to United Kingdom', expense: '500' },
];

export default function UKCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in UK
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in GBP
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
                  <td className="py-2.5 px-4 text-center">27727</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={ukImg}
                alt="UK city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={ukCollageSecondImg}
                alt="Student in UK"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                The UK is one of the most globalised economies comprising of England, Scotland, Wales and Northern
                Ireland and is among the world&apos;s biggest economies. The sectors that dominate UK&apos;s economy include
                service sector, financial services, higher education, aerospace, pharmaceuticals, manufacturing and
                production. Best paid jobs in the UK include Information Technology Managers, Engineering Professionals,
                Business and Financial Management Professionals, Legal Professionals, Aircraft Pilots &amp; Flight
                Engineers, Higher Education Teaching Professionals and Medical Practitioners.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
