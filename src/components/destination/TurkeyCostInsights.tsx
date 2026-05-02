import turkeyLeftImg from '@/assets/countries/turkey-left.png';
import turkeyRightImg from '@/assets/countries/turkey-right.png';

const costRows = [
  { type: 'Tuition Fees (Yearly)', expense: '928000' },
  { type: 'Living and Accommodation (Indicative)', expense: '16000' },
  { type: 'Airfare to Turkey (Indicative)', expense: '14800' },
  { type: 'Visa Fees', expense: '7600' },
];

export default function TurkeyCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Turkey
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in TRY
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
                  <td className="py-2.5 px-4 text-center">966400</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={turkeyLeftImg}
                alt="Turkey city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={turkeyRightImg}
                alt="Turkey flag"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Türkiye offers strong career opportunities across industries such as engineering, business, tourism, healthcare, and IT.
                Its strategic location between Europe and Asia creates a globally connected job market with growing multinational presence.
                Cities like Istanbul and Ankara are key business hubs offering internships and industry exposure. Sectors like logistics, manufacturing,
                and hospitality are particularly strong. While learning Turkish adds value, many companies operate in English, enabling international students
                to access diverse career opportunities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
