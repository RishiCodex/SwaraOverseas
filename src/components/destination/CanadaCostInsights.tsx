import canadaCollagePrimaryImg from '@/assets/destination/canada-toronto-left.png';
import canadaRightImg from '@/assets/destination/canada-right-flag.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)*', diploma: '17000', degree: '20000' },
  { type: 'Living and Accommodation', diploma: '22895', degree: '22895' },
  { type: 'Airfare from India to Canada', diploma: '2500', degree: '2500' },
  { type: 'Visa Fees (Including Biometric Fees)', diploma: '235', degree: '235' },
];

export default function CanadaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Canada
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border" colSpan={2}>
                    Annual Expenses in CAD
                  </th>
                </tr>
                <tr className="bg-primary/10 text-foreground">
                  <th className="text-left py-2 px-4 font-medium border-b border-border" />
                  <th className="text-center py-2 px-4 font-medium border-b border-border">Diploma</th>
                  <th className="text-center py-2 px-4 font-medium border-b border-border">Degree</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.diploma}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.degree}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">40370</td>
                  <td className="py-2.5 px-4 text-center">43370</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={canadaCollagePrimaryImg}
                alt="Toronto cityscape at dusk with the Gooderham Flatiron building and downtown skyline"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={canadaRightImg}
                alt="Students in Canada"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Among the wealthiest nations in the world, Canada is a land of opportunities for those who wish to
                study, live and prosper. Canada&apos;s highly sophisticated economy is fuelled by sectors such as
                Agriculture, Energy, Technology, Manufacturing and Services. Top careers include students can look
                forward to include Engineering, Construction, IT, Healthcare, Law and Banking &amp; Finance. This country
                enjoys a job growth rate well above its population growth rate and offers a high standard of living to
                all its residents including international students.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
