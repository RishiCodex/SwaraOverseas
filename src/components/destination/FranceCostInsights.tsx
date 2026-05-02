import europeImg from '@/assets/countries/europe.jpg';
import heroStudent from '@/assets/hero-student.png';
import franceFlagImg from '@/assets/countries/france-flag.jpg';
import franceLeftImg from '@/assets/countries/france-left.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '10000' },
  { type: 'Living and Accommodation (Indicative)', expense: '12000' },
  { type: 'Airfare to France (Indicative)', expense: '450' },
  { type: 'Visa Fees', expense: '50' },
];

export default function FranceCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in France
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
                  <td className="py-2.5 px-4 text-center">22500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={franceLeftImg}
                alt="France city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={franceFlagImg}
                alt="France flag"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                France is the world&apos;s fifth largest economy and is home to 31 of the world&apos;s 500 most
                powerful companies. Airbus, LVMH, Orange, Danone, Total, L&apos;Or&eacute;al and Sanofi are some of
                leading French organizations of international repute. France is also actively involved in global
                affairs as a member of leading organizations such as the European Union, The Group of Seven (G7),
                NATO and The World Trade Organization (WTO). Industries that dominate the employment market include
                health and social care, wholesale and retail trade, manufacturing, automotive, metallurgy, and
                aerospace. There is a high demand of professionals in the domains of Business and Management,
                Teaching, Information Technology, Health, Law and Aviation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
