import netherlandsLeftImg from '@/assets/countries/netherlands-left.jpg';
import netherlandsRightImg from '@/assets/countries/netherlands-right.jpg';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '11000' },
  { type: 'Living and Accommodation (Indicative)', expense: '11500' },
  { type: 'Airfare to Netherlands (Indicative)', expense: '570' },
  { type: 'Visa Fees', expense: '210' },
];

export default function NetherlandsCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Netherlands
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
                  <td className="py-2.5 px-4 text-center">23280</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={netherlandsLeftImg}
                alt="Netherlands city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={netherlandsRightImg}
                alt="Netherlands canal view"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Netherlands has one of Europe&apos;s most competitive economies and is the world&apos;s 18th largest economy.
                Top sectors driving Netherland&apos;s economy include Agriculture &amp; Food, Clean Energy &amp; Environment Technology,
                Creative &amp; High Tech Industries, Logistics, and Water Industries. Popular job sectors in Netherlands include
                Energy Sector, Water Resource Management, Aerospace &amp; Mechanical Sector, Information &amp; Communications Technology
                and Banking &amp; Finance. Netherlands is home to some of the world&apos;s leading multinationals such as Philips,
                Heineken, KLM, Shell, ING and Unilever. In addition, MNCs such as Sony, Sara Lee and Microsoft have their
                European headquarters in this country. According to the Better Life Index, Netherlands ranks top in work-life
                balance and performs well in other parameters such as jobs &amp; earnings, housing, education &amp; skills,
                environmental quality &amp; health status.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
