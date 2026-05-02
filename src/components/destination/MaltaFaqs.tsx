import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What are the major intakes available in Malta?',
    answer:
      'The major intakes available in Malta are Spring (Jan-Feb) and Fall (Sep-Oct)',
  },
  {
    question: 'What is the minimum wage rate for part-time job in Malta?',
    answer: '8 to 12 €',
  },
  {
    question: 'Are degrees from Maltese universities recognized internationally?',
    answer:
      'Yes, Maltese universities follow European Union Standards for education ensuring that the qualifications are globally accepted.',
  },
  {
    question: 'What are the language requirements to study in Malta?',
    answer:
      'The language requirements vary depending on the program and university. Students may need to provide evidence of English language proficiency through test like IELTS, TOEFL, etc. English test waiver is also possible in some universities based on student’s profile.',
  },
];

export default function MaltaFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Malta FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`malta-faq-${index}`}
                className="rounded-lg border border-border bg-card px-6 py-1 shadow-sm"
              >
                <AccordionTrigger className="py-4 text-left text-base font-semibold text-black hover:no-underline [&>svg]:text-black dark:text-foreground dark:[&>svg]:text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="pb-5 pt-0 text-sm font-normal leading-relaxed text-[#666666] dark:text-zinc-400">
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
