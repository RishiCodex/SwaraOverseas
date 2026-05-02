import singaporeImg from '@/assets/countries/singapore.jpg';
import malaysiaImg from '@/assets/countries/malaysia.png';
import singaporeLeftCustomImg from '@/assets/countries/singapore-left-custom.png';
import singaporeRightCustomImg from '@/assets/countries/singapore-right-custom.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)*', value: '20000' },
  { type: 'Living and Accommodation', value: '10000' },
  { type: 'Airfare from India to Singapore', value: '500' },
  { type: 'Visa Fees', value: '90' },
];

export default function SingaporeCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Singapore
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">Annual Expenses in SGD</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.value}</td>
                  </tr>
                ))}
                <tr className="bg-card">
                  <td className="py-2.5 px-4 font-semibold border-b border-border/70">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center font-semibold border-b border-border/70">30590</td>
                </tr>
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses Rounded Off</td>
                  <td className="py-2.5 px-4 text-center">30000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={singaporeLeftCustomImg}
                alt="Singapore city skyline"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={singaporeRightCustomImg}
                alt="Singapore campus and city"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Singapore&apos;s economy has been ranked as the most open and most pro-business economy in the world.
                Top sectors driving Singapore&apos;s economy include Information Technology, Pharmaceuticals,
                Biotechnology, Precision Engineering, Aerospace and Professional Services. A lot of multinational
                companies such as Twitter, Dyson, Tencent, LinkedIn &amp; Facebook have established their regional
                headquarters and global R&amp;D laboratories in Singapore. Singapore is a prominent business hub of Asia
                owing to its connectivity, robust economy and strong influence in the region. Singapore has also been
                ranked as the Asian city with highest quality of life by Mercer, world&apos;s leading human resource
                management consulting agency.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
