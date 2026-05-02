import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Is knowledge of Greek language mandatory to study in Cyprus ?',
    answer:
      'While the Greek language proficiency is useful in daily life in Cyprus, but it is not necessary for academic programs',
  },
  {
    question: 'What are the language requirements for international students to study in Cyprus ?',
    answer:
      'For international students IELTS or TOEFL is needed. However, the program specific language requirements differ.',
  },
  {
    question: 'What are the major intakes available in Cyprus ?',
    answer:
      'Fall intake = September to January, Spring intake = February to June',
  },
  {
    question: 'Why choose Cyprus as your study destination ?',
    answer:
      'The country is famous for its worldclass research and holistic global academic approach which make the students ready for solving future problems. The country offers a wide range of scholarships and funding opportunities for international students. Being a hub for international companies, the country has ample career opportunities. Apart from this, the climate and food of the country is favorable for most of the international students.',
  },
  {
    question: 'Are part-time jobs available while studying in Cyprus ?',
    answer:
      'Students can work part-time for up to 20 hours per week while studying in Cyprus, but their employment contract must be certified by the Department of Labour.',
  },
];

export default function CyprusFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Cyprus FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`cyprus-faq-${index}`}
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
