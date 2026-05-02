import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Are there any language barriers for international students studying in Mauritius?',
    answer:
      'No, English is the official language of Mauritius. However, due to mixed populations various languages are spoken in the country such as French, Bhojpuri, Hindi, Chinese, etc.',
  },
  {
    question: 'What education system is currently followed in Mauritius?',
    answer:
      'Mauritian education system is based on British Education System with English as the medium of instruction.',
  },
  {
    question: 'What are the intakes available in Mauritius?',
    answer:
      'September is the major intake. However, other intakes are also available such as - January, May, July, August, September and November.',
  },
];

export default function MauritiusFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Mauritius FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`mauritius-faq-${index}`}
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
