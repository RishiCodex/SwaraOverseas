import japanTempleImg from '@/assets/countries/japan-temple-1.png';
import japanMountFujiImg from '@/assets/countries/japan-mount-fuji.png';

/** Powder blue header/footer — matches Malaysia cost table styling */
const tableAccentClass =
  'bg-[#E6ECF5] text-foreground border-b border-slate-200/70 dark:bg-slate-800/55 dark:text-foreground dark:border-slate-600/50';

const costRows = [
  { type: 'Tuition Fees for One-Year (Indicative)*', value: '1700000' },
  { type: 'Living and Accommodation', value: '1260000' },
  { type: 'Airfare', value: '130000' },
  { type: 'Visa fees', value: '3600' },
];

export default function JapanCostInsights() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in Japan
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border mb-10 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className={tableAccentClass}>
                  <th className="text-left py-3.5 px-5 font-semibold border-b border-slate-200/70 dark:border-slate-600/50">
                    Types of Expenses
                  </th>
                  <th className="text-right py-3.5 px-5 font-semibold border-b border-slate-200/70 dark:border-slate-600/50">
                    Annual Expenses in JPY
                  </th>
                </tr>
              </thead>
              <tbody>
                {costRows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-3 px-5 border-b border-border/60 text-foreground">{row.type}</td>
                    <td className="py-3 px-5 text-right border-b border-border/60 text-foreground tabular-nums">
                      {row.value}
                    </td>
                  </tr>
                ))}
                <tr className={`${tableAccentClass} font-semibold`}>
                  <td className="py-3.5 px-5">Total Expenses</td>
                  <td className="py-3.5 px-5 text-right tabular-nums">3193600</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-8 lg:gap-10 items-start mt-10 md:mt-14">
            <div className="relative h-[310px] w-full mx-auto max-w-md md:max-w-none">
              <img
                src={japanTempleImg}
                alt="Japan temple"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={japanMountFujiImg}
                alt="Mount Fuji and pagoda in Japan"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                Japan has one of the strongest economies in Asia. Much of its wealth comes from manufacturing,
                technology, and service industries, such as automotive, electronics, robotics, and banking. Japan is a
                global leader in innovation, high-tech manufacturing, and sustainable practices. The country exports cars,
                electronics, machinery, and precision equipment, and offers a wide range of career opportunities in
                technology, research, business, and international trade.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
