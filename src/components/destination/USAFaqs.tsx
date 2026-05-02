import type { ReactNode } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type FaqItem = {
  question: string;
  answer: ReactNode;
};

const faqs: FaqItem[] = [
  {
    question: 'Can you work while studying in the United States?',
    answer:
      'As an international student you may work on campus up to 20 hours/week in the first year of study in US and can apply to work off-campus in the subsequent years only with due permission of the International Student Office under CPT or OPT.',
  },
  {
    question: 'What are the English Language Proficiency requirements?',
    answer:
      'U.S. universities require an English language proficiency test before admission and the test requirements vary depending on the course you apply for. English Language Ability Tests. The most common tests of English language ability are the Test of English as a Foreign Language (TOEFL), the International English Language Testing System (IELTS), and the Pearson Test of English (PTE).',
  },
  {
    question: 'What are the other Standardized Tests for USA?',
    answer: (
      <div className="space-y-3 text-foreground">
        <p className="font-medium">Undergraduate Level Examinations</p>
        <p>
          ✅<strong> SAT:</strong> A standardized test to evaluate the written, verbal and mathematical skills of
          the applicants.
        </p>
        <p>
          ✅<strong> ACT:</strong> To test the student's ability in English, Math, Science, Reading and Writing
          sections.
        </p>

        <p className="font-medium">Graduate-Level Examinations</p>
        <p>
          ✅<strong> GRE:</strong> A standardized test of verbal reasoning, quantitative reasoning, and analytical
          writing for graduate-level study.
        </p>
        <p>
          ✅<strong> GMAT:</strong> A standardized test for MBA applicants and for business programs that measures
          basic verbal, mathematical, analytical writing and integrated reasoning skills.
        </p>
        <p>
          ✅<strong> MCAT:</strong> A standardized examination that assesses problem solving, critical thinking,
          writing skills, and knowledge of science concepts and principles essential for the study of medicine.
        </p>
        <p>
          ✅<strong> LSAT:</strong> A standardized test to measure the reading and verbal reasoning skills used by the
          law schools as an assessment factor for admission.
        </p>
        <p>
          ✅<strong> DAT:</strong> A test to measure general academic ability, comprehension of scientific information,
          and perceptual ability, used for admission to Dental schools.
        </p>
      </div>
    ),
  },
  {
    question: 'What are the popular courses in the USA?',
    answer:
      'STEM (Sciences, Technology, Engineering and Mathematics) subjects are mostly opted by international as well as domestic students to study in USA. However, Psychology, Business Administration, Education, Economics and Political Science are certain other popular courses.',
  },
  {
    question: 'Are any scholarships available for international students in USA?',
    answer:
      'Scholarships and grants are usually awarded to international students in USA on the basis of merit, need or any other exceptional excellence like proficiency in sports, cultural activities or a remarkable contribution in community service. The study abroad scholarships are highly competitive. Many American universities also offer grants for foreign students who wish to study at their institution but these vary substantially from university to university. The Standardized Test scores play a vital role in U.S. universities granting scholarships.',
  },
];

export default function USAFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in USA FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`usa-faq-${index}`}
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
