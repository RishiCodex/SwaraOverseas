import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'Why study in France?',
    answer:
      'France is renowned for its prestigious education system, with a long history of academic excellence. The country offers a wide range of programs in various fields, including arts, sciences, engineering, business, and humanities. French universities and Grandes ecoles are highly regarded worldwide, providing quality education and research opportunities. France is culturally rich, offering a vibrant lifestyle and the chance to explore diverse landscapes, cuisines, and traditions.',
  },
  {
    question: 'What are the language requirements for studying in France?',
    answer:
      "While many programs are offered in French, there is an increasing number of programs taught in English, especially at the master's and doctoral levels. Most of the colleges offer bachelors and masters with a waiver to ELP test scores, which means students can apply without IELTS/TOEFL scores. Language requirements vary depending on the program and institution.",
  },
  {
    question: 'Which scholarships are offered to international students in France?',
    answer:
      "There are various scholarships and funding opportunities available for international students in France. The French government, as well as universities, research organizations, and external funding bodies, offer scholarships based on academic merit, financial need, and other criteria. It's essential to research and apply for scholarships well in advance, as deadlines and eligibility criteria may vary.",
  },
  {
    question: 'How much does it cost to study in France?',
    answer:
      'Tuition fees in France are relatively low compared to other countries, especially for public universities and institutions. International students from outside the EU/EEA may be required to pay higher tuition fees, but they are still generally lower than in countries like the UK or the US. The tuition fees ranges between EUR 8000 - EUR 20000 per annum. The cost of living in France varies depending on the city and lifestyle but is generally moderate.',
  },
  {
    question: 'Are part-time jobs available while studying in France?',
    answer:
      'YES. International students in France are allowed to work part-time while studying. Part-time work opportunities are available in sectors such as retail, hospitality, tutoring, and internships.',
  },
];

export default function FranceFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in France FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`faq-${index}`}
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
