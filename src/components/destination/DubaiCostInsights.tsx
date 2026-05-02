import dubaiLeftImg from '@/assets/countries/dubai-left.png';
import dubaiRightImg from '@/assets/countries/dubai-right.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)*', expense: '50000' },
  { type: 'Living and Accommodation', expense: '30000' },
  { type: 'Airfare from India to Dubai', expense: '1500' },
  { type: 'Visa Fees', expense: '7000' },
];

export default function DubaiCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Dubai
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in AED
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
                  <td className="py-2.5 px-4 text-center">88500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={dubaiLeftImg}
                alt="Dubai city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={dubaiRightImg}
                alt="Dubai waterfront skyline"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Second wealthiest emirate in the UAE, Dubai is known as the top business doorway for African and middle eastern countries.
                Top sector that drives growth of this economy is tourism though Dubai is fast developing an epicentre for service industries including Information Technology and Finance.
                Dubai Internet City and Dubai Media City are known for housing top IT firms and media organizations such as Microsoft, Oracle Corporation, IBM, HP, BBC, CNN and Sky News.
                Top jobs/sectors to look forward in Dubai include E-Commerce, Digital Marketing Specialists, Business Development &amp; Sales, Education and Engineering &amp; Technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
