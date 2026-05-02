import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'Why Study in Australia?',
    answer:
      'Australia has some of the very best attributes desired by international students in a study-abroad destination. With high ranked universities, availability of part-time jobs, and 6 years* Post Study Work Visa, students find Australia one of the best places to obtain their higher education.',
  },
  {
    question: 'Which courses can we apply in Australian Institutions?',
    answer:
      'You can opt for a course of your choice, be it from Science, Management, Tourism, Hospitality, Commerce, Humanities, Engineering, Law or Health Sciences. Whatever you choose you will get the best as Australian institutions rank among the world\'s best particularly in the fields of Engineering and Technology, Medicine, Nursing, Environmental Science, Accounting and Finance.',
  },
  {
    question:
      'What are the different study levels that we can apply for to pursue higher education in Australia?',
    answer:
      'You can apply for undergraduate, postgraduate & research courses. You can also apply for the package courses which include diploma leading to an undergraduate degree and graduate diplomas leading to post graduate degrees.',
  },
  {
    question: 'What are the most popular courses in Australia?',
    answer: 'Agricultural Sciences, Information Technology, Hospitality Management, Engineering, Science.',
  },
  {
    question: 'What are the entry requirements for Australia?',
    answer: (
      <>
        You will need to meet a range of entry requirements both for your institution application and your visa application for Australia.
        <br />
        <br />
        Academic requirements
        <br />
        English language requirements
        <br />
        Evidence of funds to support your study
        <br />
        Overseas student health cover
      </>
    ),
  },
];

export default function AustraliaFaqs() {
  const prefix = 'australia-faq';
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Australia FAQs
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
