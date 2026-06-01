import usaLeftImg from '@/assets/destination/usa-flag-left.png';
import usaRightImg from '@/assets/destination/usa-right-nyc.png';

export default function USACareersInsights() {
  return (
    <section className="pt-2 pb-16 bg-background">
      <div className="container-custom scroll-reveal">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-[420px,1fr] gap-8 items-start mt-8 md:mt-12">
            <div className="relative h-[310px] w-full">
              <img
                src={usaLeftImg}
                alt="USA university campus"
                className="absolute left-0 top-0 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
              <img
                src={usaRightImg}
                alt="Student in USA"
                className="absolute right-0 top-12 h-[250px] w-[58%] rounded-2xl object-cover shadow-md"
                loading="lazy"
              />
            </div>
            <div>
              <h2 className="font-serif text-xl md:text-2xl font-bold text-foreground mb-3">
                Careers &amp; Industry Insights
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                One of the most technologically powerful and dynamic countries, the USA is the largest &amp; most
                dominant economy globally, making it a top destination to study in USA for ambitious students. Sectors
                that empower this world&apos;s most productive economy include Healthcare, Technology, Construction,
                Retail, Manufacturing, Finance &amp; Insurance and Real Estate. Top jobs with high remuneration prospects
                for international students include Medicine, Computer &amp; Information Systems Managers, Architectural
                &amp; Engineering Managers and Marketing &amp; Financial Managers. Standard of Living in the USA is among the
                highest in the world with high per capita income. This nation performs very well in many measures of
                well-being such as income &amp; wealth, health status, jobs and earnings, education &amp; skills and
                environmental quality.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
