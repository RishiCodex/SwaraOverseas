import greeceLeftImg from '@/assets/countries/greece-left.png';
import greeceRightImg from '@/assets/countries/greece-right.png';

const costRows = [
  { type: 'Tuition Fees for one-year (Indicative)', expense: '6000' },
  { type: 'Living and Accommodation (Indicative)', expense: '8500' },
  { type: 'Airfare to Athens (Indicative)', expense: '550' },
  { type: 'Visa Fees', expense: '90' },
];

export default function GreeceCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Greece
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
                  <td className="py-2.5 px-4 text-center">15140</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full mb-10">
              <img
                src={greeceLeftImg}
                alt="Greece city"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={greeceRightImg}
                alt="Greek heritage architecture"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">Careers &amp; Industry Insights</h3>
              <p className="text-muted-foreground leading-relaxed">
                Greece is a high-income EU economy with steady growth, driven by services, investment, and exports.
                It is an active member of key international organisations, including the European Union, Eurozone, NATO, OECD, and WTO, which support a stable business and regulatory environment.
                Major sectors include tourism, shipping, energy (including renewables), banking and financial services, telecommunications, construction, food processing, and manufacturing of industrial products.
                Leading Greek and Greece-based companies include banks such as Eurobank, National Bank of Greece, Alpha Bank, and Piraeus Bank; energy and utilities groups like HELLENiQ Energy, Motor Oil Hellas,
                and Public Power Corporation; telecom giant OTE (Cosmote); major consumer and industrial brands like OPAP, Jumbo, Titan Cement, and GEK TERNA. There is a growing demand in information technology and digital services,
                engineering, healthcare, tourism and hospitality, shipping and logistics, green and renewable energy, construction, and financial services. In practice, roles such as software developers, data analysts, cybersecurity specialists,
                engineers, nurses, tourism managers, digital marketers, and financial analysts are expected to remain particularly attractive for skilled international professionals.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
