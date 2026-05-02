import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What makes Sweden an ideal study abroad destination?',
    answer:
      'Sweden imparts high quality of education and research (2nd in the world after USA). The cost of education is also low when compared to countries like US, Australia, UK, etc. The universities in Sweden are ranked amongst the top institutions in the world. 8 Swedish institutions are listed in top 350 QS world ranking universities. You will experience a truly International study environment. Sweden is a modern, innovative country and is totally safe for international students. 86% of Swedish population can communicate in English. Admissions are possible without IELTS based on English as the medium of instruction for previous studies. All students can work part time 20 hours a week while studying. Many degree programs in Sweden include Internships and most of them are paid as well.',
  },
  {
    question: 'What courses and programs can we apply for to Study in Sweden?',
    answer:
      "You can apply for Bachelor's, Master's and Doctoral level courses to study in Sweden.",
  },
  {
    question: 'What are the entry requirements for a Bachelor’s degree in Sweden?',
    answer:
      "The general entry requirements for bachelor's level studies are\n\n• Successful completion of higher secondary school education with Math as a subject.\n• Proficiency in English Most study programmes have specific entry requirements in addition to the general requirements and are often linked to the area of study of the course.",
  },
  {
    question: 'What are the entry requirements for a Master’s degree in Sweden?',
    answer:
      "General Entry Requirements To meet the entry requirements for master's level studies in Sweden, you must have been awarded a Bachelor's degree from a recognised university. Most institutions require that the student has completed sixteen years of education. Specific Entry Requirements English\n\n• Demonstrate proficiency in English through TOEFL, IELTS or PTE scores.\n• Check the website of the university where you would like to study in Sweden for more information about language requirements as they determine what level is required for Master's course. Other Specific Requirements In addition to the requirement described above, there may be other specific entry requirements as well for the course you wish to apply for.",
  },
  {
    question: 'What are the popular course options available in Sweden?',
    answer:
      'Bachelors\n\n• Bio medicine\n• International Economics\n• International Management\n• Software Development/Computer Science\n\nMasters\n\n• Bio medicine/Biotechnology\n• Engineering Management\n• Renewable Energy\n• Sustainability\n• Engineering',
  },
];

export default function SwedenFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Sweden FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`sweden-faq-${index}`}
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
