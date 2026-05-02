import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is there any language barrier for international students in China ?',
    answer:
      "Studying at universities and institutions will not be the problem if the program's medium of instruction is English. However, it will be helpful to have some knowledge of Mandarin for easy communication with locals of the country",
  },
  {
    question: 'What is HSK ?',
    answer:
      'Hanyu Shuiping Kaoshi (HSK) is a test for Chinese language ability for international students who wants to pursue education in Chinese language. The test requirement is not applicable for those students who wants to complete their education in English medium',
  },
  {
    question: 'Can I do a part time job while studying ?',
    answer:
      'International students can work part time. However, they need to get approval from their academic institutions and the entry and exit administrative authorities',
  },
];

export default function ChinaFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in China FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`china-faq-${index}`}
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
