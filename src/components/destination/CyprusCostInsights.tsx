import cyprusLeftImg from '@/assets/countries/cyprus-left.jpg';
import cyprusRightImg from '@/assets/countries/cyprus-right.jpg';

const costRows = [
  { type: 'Annual tuition fees (Indicative)', expense: '14000' },
  { type: 'Living and Accommodation (Indicative)', expense: '15000' },
  { type: 'University Application Fee (Indicative)', expense: '100' },
  { type: 'Air Fare (Indicative)', expense: '320' },
];

export default function CyprusCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Cyprus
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
                  <td className="py-2.5 px-4 text-center">24420</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={cyprusLeftImg}
                alt="Cyprus city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={cyprusRightImg}
                alt="Cyprus city street"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Cyprus is an international business center and is home to leading international companies which in turn increases employment opportunities in the EU and global markets.
                Students get the chance to immerse themselves in industrial internship and placement opportunities. The modern, advanced and innovative infrastructure helps students to enhance their learning experience,
                encourage creativity among students and prepare students for the future demands of the international workforce.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
