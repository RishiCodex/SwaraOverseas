import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'What are the requirements for admission into Canadian institutions?',
    answer:
      'Each institution in Canada has its own policy regarding admission requirements for international students. The entry criteria may vary according to the programs as well. The minimum percentage required for Community Colleges is 55% and above in the previous educational qualification and for universities it is 60% and above. Besides, an English Proficiency score is also required. The websites of the institutions may also be checked to get the exact requirements.',
  },
  {
    question: 'Which study fields can we opt for in Canada?',
    answer:
      'You will get varied options in the technical and professional fields including: Business, Agriculture and Agri-Food, Health, Social services, Broadcasting and Journalism, Hospitality and Tourism, Design, Technology, Sciences, Information Technology, Engineering, Environment, Languages, and Arts',
  },
  {
    question: 'How much does it cost to study in Canada?',
    answer:
      'Studying in Canada can be relatively cheaper as Canada offers low tuition rates for international students as compared to the U.S., the U.K., and Australia. The average cost of study including tuition and living cost is CAD 35,000 per year.',
  },
  {
    question: 'What type of accommodation will be available for students?',
    answer:
      'You can opt for on-campus housing ranging from shared condominiums to dormitory-style housing or choose to live off-campus. The cost for on-campus housing may or may not include a meal plan and or other utilities such as phone and internet connection. Accommodation prices may be lower off-campus but you will have to bear the extra cost of furnishings, water, electricity and/or other miscellaneous expenses.',
  },
  {
    question: 'Are there any scholarships offered to international students in Canada?',
    answer:
      'The eligibility for scholarships for international students aspiring to study in Canada is judged on the basis of outstanding academic grades and exceptional English Proficiency scores. Scholarships are mostly offered by the universities without any particular application based on the eligibility benchmarks but at some institutions the students need to apply for the same.',
  },
];

export default function CanadaFaqs() {
  const prefix = 'canada-faq';
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Canada FAQs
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
