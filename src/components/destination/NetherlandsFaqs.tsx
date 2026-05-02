import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Why study in Netherlands for International Student?',
    answer:
      'The Netherlands is known for its high-quality education system, with many programs taught in English. Dutch universities are internationally recognized and offer a wide range of programs in various fields.',
  },
  {
    question: 'What are the English Language Proficiency requirements?',
    answer:
      'While Dutch is the official language of the Netherlands, many programs at Dutch universities are taught in English. Knowledge of Dutch Language is not a mandatory requirement for college and study visa applications. International students applying for English-taught programs need to demonstrate proficiency in English through tests such as IELTS or TOEFL.',
  },
  {
    question: 'Which scholarships are offered to international students in the Netherlands?',
    answer:
      'Scholarships and funding opportunities are available for international students in the Netherlands. The Dutch government, universities, and various organizations offer scholarships based on academic merit, financial need, and other criteria.',
  },
  {
    question: 'How much does it cost to study in Netherlands?',
    answer:
      'Tuition fees for international students in the Netherlands vary depending on the program and the university. The tuition fees range from EUR 10000 - EUR 25000 per annum. The cost of living in the Netherlands is moderate compared to other European countries, with expenses such as accommodation, food, transportation, and health insurance to consider.',
  },
  {
    question: 'What are the part-time work opportunities in the Netherlands?',
    answer:
      'International students in the Netherlands are allowed to work 16 hours per week as part-time during their studies. Part-time work opportunities are available in sectors such as hospitality, retail, tutoring, and internships.',
  },
];

export default function NetherlandsFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Netherlands FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`netherlands-faq-${index}`}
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
