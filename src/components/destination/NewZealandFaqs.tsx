import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'Why is New Zealand developing as a study abroad destination?',
    answer:
      'The New Zealand study abroad experience is one of a kind with perfect programs for students from almost every major. It is based on the prestigious British Education System and all the eight universities of New Zealand are ranked in the top 3% in the world. The support services for international students are amongst one of the best and the country is welcome to immigration. Due to these reasons, New Zealand has developed as an ideal overseas study destination.',
  },
  {
    question: 'What are the popular study fields in New Zealand?',
    answer:
      'The popular study fields in New Zealand are • Business and Management • Information Technology • Engineering and Technology • Construction, Architecture and Built Environment • Health • Operations and Logistics • Hospitality and Tourism',
  },
  {
    question: 'Why Study in New Zealand?',
    answer:
      'International reputation as a provider of Quality Education · No Application Fees · Lenient Admission Requirements · Tuition fees may be paid after receiving the Approval in Principle · There are umpteen Industry Projects for International Students · New Zealand has a strong Research-Intensive Curriculum',
  },
  {
    question: 'How can I choose a University or Institution in New Zealand?',
    answer:
      'New Zealand has a flexible education system, with a wide range of Institutions to choose from. You can check out your study options, or start exploring the Universities, Institutes of Technology & Polytechnics and Private Institutions.',
  },
  {
    question: 'How much does it cost to study in New Zealand?',
    answer:
      'Tuition fees for international students to study in New Zealand depends on the Institution, program, place and duration of study. On an average you would need $17,000-$40,000 per year based on the Institution and program you choose.',
  },
];

export default function NewZealandFaqs() {
  const prefix = 'newzealand-faq';
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in New Zealand FAQs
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
