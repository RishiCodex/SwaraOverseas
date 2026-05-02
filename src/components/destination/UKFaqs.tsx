import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'What are the popular courses to study in UK?',
    answer:
      'UK is the global leader in numerous areas of education like engineering, science, art & design, business & management, law and finance for study in UK.',
  },
  {
    question: 'How can we apply for undergraduate or post graduate courses to study in UK?',
    answer:
      'You can register and apply for an undergraduate course through UCAS (Universities and Colleges Admissions Service). Postgraduate courses in the UK have their own particular entry requirements and application processes, so it is better to check the individual course websites for the relevant instructions.',
  },
  {
    question: 'Do international students get scholarships in UK?',
    answer:
      'Numerous scholarships, bursaries and grant schemes are on offer for international students and depending on your nationality, you may be eligible for a loan or financial support also from the UK government. Many institutions also offer their own financial assistance.',
  },
  {
    question: 'Can I work in the UK on a study visa?',
    answer:
      'You can take a part-time job, work placement or internship alongside your study in UK and the hours and type of work will depend on the type of visa and your sponsoring university or college.',
  },
  {
    question: 'What type of accommodation is available for students in UK?',
    answer:
      'You can stay in the halls of residence that are on-site or nearby the university or college or rent your own accommodation. You can also opt for a shared living accommodation.',
  },
];

export default function UKFaqs() {
  const prefix = 'uk-faq';
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in UK FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`${prefix}-${index}`}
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
