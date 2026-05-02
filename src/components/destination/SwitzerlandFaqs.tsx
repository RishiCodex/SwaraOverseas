import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Why is Switzerland the best country in the world ?',
    answer:
      'Switzerland consistently ranked highly due to its high standard of living, excellent education system, developed healthcare system, efficient public transport, stable economy, best hospitality & tourism industry, and beautiful natural landscapes.',
  },
  {
    question: 'What sets Switzerland’s education system apart ?',
    answer:
      'The country’s education system has high standards and is known for its emphasis on innovation. The education system is designed in such a way that students spend half of the duration of the program studying and the other half on paid internships which makes them industry ready.',
  },
  {
    question:
      'Are there any specific language requirements other than English to study at Swiss Universities ?',
    answer:
      'Proficiency in English is a must to get admission in Swiss Universities. However, to communicate with the people of the country having knowledge of languages like German, French or Italian will be helpful.',
  },
  {
    question: 'What are the popular courses of study in Switzerland?',
    answer:
      'Switzerland offers diverse courses in Engineering, Technology, Finance, Business, Life Sciences, Medicine, Environmental Sciences, Hospitality Management, International Relations and Diplomacy.',
  },
  {
    question: 'Can international students work part time while studying in Switzerland ?',
    answer:
      'Yes, international students can work for maximum of 15 hours in a week during their studies and up to 100% during semester breaks. Students from outside the EU/EFTA region may only start working six months after the beginning of their studies. In these cases, the employer must submit a corresponding request for taking up employment to ensure that an employment check can be carried out.',
  },
];

export default function SwitzerlandFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Switzerland FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`switzerland-faq-${index}`}
                className="rounded-lg border border-border bg-card px-5 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-4 text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
