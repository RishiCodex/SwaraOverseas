import newZealandCollagePrimaryImg from '@/assets/destination/new-zealand-auckland-skyline.png';
import newZealandRightImg from '@/assets/destination/new-zealand-right-station.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '25000' },
  { type: 'Living and Accommodation', expense: '20000' },
  { type: 'Airfare to New Zealand (Indicative)', expense: '2000' },
  { type: 'Visa Fees', expense: '430' },
];

export default function NewZealandCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in New Zealand
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">
                    Annual Expenses in NZD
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
                  <td className="py-2.5 px-4 text-center">47430</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={newZealandCollagePrimaryImg}
                alt="Auckland skyline at night across the harbour, New Zealand"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={newZealandRightImg}
                alt="New Zealand city"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                New Zealand is one of the Asia-Pacific region&apos;s most prosperous countries and has been experiencing a
                rapid economic growth over the past few decades. NZ has the 2nd freest &amp; one of the most globalized
                economies that depends greatly on international trade. NZ&apos;s economy is primarily driven by sectors of
                services, mining &amp; manufacturing, forestry, agriculture &amp; dairy, while IT is making big strides to gain
                a major share. Industries that have excellent employment prospects include Engineering, Business &amp;
                Finance, Health &amp; Social Services, and IT &amp; Hospitality. Standard of Living in NZ is relatively higher
                but is worth the opportunities and peaceful and high-quality life this country offers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
