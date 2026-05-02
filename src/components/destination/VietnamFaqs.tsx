import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What are the major intakes available in Vietnam?',
    answer:
      'February, June and October',
  },
  {
    question: 'Are degrees from Vietnamese universities recognized internationally?',
    answer:
      'Yes',
  },
  {
    question: 'Is English language proficiency test mandatory to study in Vietnam?',
    answer:
      'Yes and some universities have their own language proficiency test',
  },
  {
    question: 'Should I need to learn Vietnamese in order to study in Vietnam?',
    answer:
      "If your program's medium of instruction is English than you are not required to learn Vietnamese in order to get admission to the universities. However, learning it will aid in communicating with the locals",
  },
];

export default function VietnamFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Vietnam FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`vietnam-faq-${index}`}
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
