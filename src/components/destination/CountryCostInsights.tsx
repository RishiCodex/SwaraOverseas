type CostRow = {
  type: string;
  value: string;
};

type CountryCostInsightsProps = {
  title: string;
  currencyLabel: string;
  rows: CostRow[];
  total: string;
  imageLeft: string;
  imageRight: string;
  imageLeftAlt: string;
  imageRightAlt: string;
  insights: string;
};

export default function CountryCostInsights({
  title,
  currencyLabel,
  rows,
  total,
  imageLeft,
  imageRight,
  imageLeftAlt,
  imageRightAlt,
  insights,
}: CountryCostInsightsProps) {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto space-y-8 md:space-y-10">
          <h2 className="text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            {title}
          </h2>

          <div className="rounded-2xl overflow-hidden border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">{currencyLabel}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, index) => (
                  <tr key={row.type} className={index % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}>
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.value}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">{total}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-[420px,1fr] gap-12 md:gap-16 items-start">
            <div className="relative h-[310px] w-full">
              <img
                src={imageLeft}
                alt={imageLeftAlt}
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={imageRight}
                alt={imageRightAlt}
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h3>
              <p className="text-muted-foreground leading-relaxed">{insights}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
