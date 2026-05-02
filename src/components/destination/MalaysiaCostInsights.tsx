import malaysiaImg from '@/assets/countries/malaysia.png';
import sriLankaImg from '@/assets/countries/sri-lanka.png';
import malaysiaLeftFinalImg from '@/assets/countries/malaysia-left-final.png';
import malaysiaRightFinalImg from '@/assets/countries/malaysia-right-final.png';

const costRows = [
  { type: 'Annual tuition fees (Indicative)', value: '60000' },
  { type: 'Annual living expenses (Indicative)', value: '25500' },
  { type: 'Airfare to Malaysia (Indicative)', value: '467' },
  { type: 'Visa Fees', value: '3500' },
  { type: 'Application Fees', value: '5000' },
];

export default function MalaysiaCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Malaysia
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">Annual Expenses in RM</th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.value}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">94467</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={malaysiaLeftFinalImg}
                alt="Malaysia city skyline"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={malaysiaRightFinalImg}
                alt="Students in Malaysia"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Apart from the tourism and hospitality industry, the country is also known for its innovative
                financial sector, palm oil exportation, manufacturing industry, automotive industry and sector of oil,
                gas and energy. Malaysia&apos;s fully developed economy opens doors for a diverse range of employment and
                business opportunities including start-ups for international students. International students can work
                part-time for a maximum of 20 hours per week during semester breaks or holidays of more than 7 days.
                Most internship opportunities in Malaysia come with stipend.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
