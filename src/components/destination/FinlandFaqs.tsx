import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Why Study in Finland?',
    answer:
      'Finland offers high-quality education with a strong emphasis on research and innovation. Finnish universities are renowned for their cutting-edge facilities and resources. The country provides a safe and welcoming environment for international students. Finland is known for its excellent work-life balance and high standard of living.',
  },
  {
    question: 'What are the language requirements for studying in Finland?',
    answer:
      'Most degree programs in Finland are offered in English, so proficiency in English is mandatory. Some programs may require additional language proficiency in Finnish or Swedish, depending on the university and the program.',
  },
  {
    question: 'How to apply to Finnish universities and what documents are needed?',
    answer:
      "Application procedures may vary between universities and programs. Generally, an online application is submitted online through the university's admission portal. Supporting documents required for submitting an application include transcripts, letters of recommendation, and proof of language proficiency.",
  },
  {
    question: 'Do international students get scholarships in Finland?',
    answer:
      'Yes. Finland offers scholarships and grants for international students. The Finnish government, universities, and various organizations provide funding opportunities.',
  },
  {
    question: 'How much does it cost to study in Finland?',
    answer:
      "While tuition fees are generally free for students from EU/EEA countries and Switzerland, non-EU/EEA students may be required to pay tuition fees which ranges from EUR 8000 - EUR 15000 per annum. The cost of living in Finland varies depending on the city and lifestyle, but it's generally moderate compared to other European countries.",
  },
];

export default function FinlandFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Finland FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`finland-faq-${index}`}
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
