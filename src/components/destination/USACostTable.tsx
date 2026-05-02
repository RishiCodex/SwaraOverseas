export default function USACostTable() {
  const costs = [
    { type: 'Tuition Fees for one-year (Indicative)*', expense: '25000' },
    { type: 'Living and Accommodation', expense: '15000' },
    { type: 'Airfare from India to USA', expense: '1000' },
    { type: 'Visa Fees (Visa & SEVIS)', expense: '535' },
  ];

  return (
    <section className="section-padding bg-background pb-6">
      <div className="container-custom scroll-reveal">
        <div className="mb-8">
          <h2 className="text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Cost of Studying in USA
          </h2>
        </div>
        <div className="max-w-5xl mx-auto">
          <div className="rounded-2xl overflow-hidden border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary/15 text-foreground">
                  <th className="text-left py-3 px-4 font-semibold border-b border-border">Types of Expenses</th>
                  <th className="text-center py-3 px-4 font-semibold border-b border-border">Annual Expenses in USD</th>
                </tr>
              </thead>
              <tbody>
                {costs.map((row, i) => (
                  <tr
                    key={i}
                    className={i % 2 === 0 ? 'bg-card' : 'bg-secondary/20'}
                  >
                    <td className="py-2.5 px-4 border-b border-border/70">{row.type}</td>
                    <td className="py-2.5 px-4 text-center border-b border-border/70">{row.expense}</td>
                  </tr>
                ))}
                <tr className="bg-primary/15 font-semibold text-foreground">
                  <td className="py-2.5 px-4">Total Expenses</td>
                  <td className="py-2.5 px-4 text-center">41535</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
