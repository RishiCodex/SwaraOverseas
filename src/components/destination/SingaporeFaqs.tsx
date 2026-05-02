import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Which are Top Universities in Singapore?',
    answer:
      'The following is the List of Universities in Singapore for International Students to study abroad. 1. National University of Singapore 2. S P Jain School of Global Management 3. Curtin Singapore 4. Management Development Institute of Singapore 5. Raffles Design Institute 6. Technical University of Munich Asia 7. SIM Global Education 8. James Cook University 9. PSB Academy 10. William Angliss Institute',
  },
  {
    question: 'Is Singapore the Best Place to Study?',
    answer:
      "Singapore is becoming Asia's premier international study destination, attracting students from around the world. The country also ranks highly in terms of student satisfaction, safety, and affordability. Singapore's strong economy and diversity of job opportunities make its education system one of the world's most sought-after study destinations.",
  },
  {
    question: 'Is Singapore Reasonable to Study?',
    answer:
      "There is no doubt that Singaporean universities aren't the most affordable in Asia, but the government provides financial aid to international students. Being one of Asia's biggest hubs for education, Singapore offers comparatively affordable tuition fees and the opportunity to live in a multicultural, liberal, and vibrant environment.",
  },
  {
    question: 'What Are the Benefits of Studying in Singapore?',
    answer:
      'Below are some of the advantages of studying in Singapore: 1. English is the Medium of Instruction 2. Less Expensive University Fees Compared to US and UK 3. High-Quality Education 4. Multicultural 5. Safe and Comfortable Environment 6. A Wide Range of Business Programmes 7. Understanding Singlish 8. Maintaining a Budget',
  },
];

export default function SingaporeFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Singapore FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`singapore-faq-${index}`}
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
