export default function USACostTable() {
  const costs = [
    { type: 'UG (Undergraduate) / Bachelor\'s', expense: '$15,000' },
    { type: 'PG (Post Graduate) / Master\'s', expense: '$20,000' },
    { type: 'Doctoral Degree', expense: '$28,000' },
    { type: 'Books & Supplies', expense: '$1,200' },
    { type: 'Average Room Rent', expense: '$8,000 - $12,000' },
    { type: 'Transportation Cost', expense: '$1,000 - $1,500' },
    { type: 'Total (Food / Misc)', expense: '$2,500 - $4,000' },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-custom scroll-reveal">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
            Cost of Studying in USA
          </h2>
        </div>
        <div className="max-w-3xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border">
            <table className="w-full">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="text-left py-4 px-6 font-semibold">Types of Courses</th>
                  <th className="text-right py-4 px-6 font-semibold">Annual Expenses in USD</th>
                </tr>
              </thead>
              <tbody>
                {costs.map((row, i) => (
                  <tr
                    key={i}
                    className={`border-b border-border ${
                      i === costs.length - 1
                        ? 'bg-primary text-primary-foreground font-semibold'
                        : i % 2 === 0
                        ? 'bg-card'
                        : 'bg-secondary/30'
                    }`}
                  >
                    <td className="py-3 px-6">{row.type}</td>
                    <td className="py-3 px-6 text-right">{row.expense}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
