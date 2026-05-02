import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What are the benefits of studying in Malaysia ?',
    answer:
      'The country offers worldclass education at affordable prices. Its location in our globe within the Asia Pacific region has a diverse market opening the doors for potential job opportunities for international students. Apart from this, being a part of the Mediterranean environment and lifestyle enhances students’ quality of life. Students who have low budget but want to study in highly ranked international university can opt for Malaysia',
  },
  {
    question: 'Are there any language barriers in Malaysia for international students ?',
    answer:
      'No, English is the widely spoken language in Malaysia. Students need to appear for IELTS or TOEFL to be a part of Malaysian University. However, language test waiver is also possible based on student’s profile.',
  },
  {
    question: 'Are there any scholarships available for international students ?',
    answer:
      'There are abundant scholarship opportunities for international students offered by universities in Malaysia. Students can get information regarding scholarships on the universities’ portal or website',
  },
  {
    question: 'Can I pursue two degrees at the same time in Malaysia ?',
    answer:
      'No, students are allowed to study only one full degree at a time.',
  },
];

export default function MalaysiaFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Malaysia FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`malaysia-faq-${index}`}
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
