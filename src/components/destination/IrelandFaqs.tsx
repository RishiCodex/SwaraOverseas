import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: "What are the most popular universities to pursue master's degrees in Ireland?",
    answer:
      "In Ireland, there are many universities that offer master’s degrees. There are 8 Government-funded Irish Universities that offer master’s programs. These universities offer high-quality education that can lead to career success. The following is a list of Irish universities • Trinity College Dublin, Dublin • University College Dublin, Dublin • The National University of Ireland Galway, Galway • University College Cork, Cork • Dublin City University, Dublin • University of Limerick, Limerick • Maynooth University, Maynooth • Technological University Dublin • Dundalk Institute of Technology, Dundalk • Technological University of the Shannon: Midlands Midwest, Shannon",
  },
  {
    question: "What are the eligibility criteria for admission to Irish universities?",
    answer:
      "For students seeking master's degrees from Irish institutions, they need a graduation grade of 55%-75% and an IELTS score of 6.5. There are also some selective universities that accept IELTS scores of 5.5.",
  },
  {
    question: "Why Study in Ireland?",
    answer:
      "Ireland is home to 9 of 10 global ICT companies, 8 of 10 global pharmaceutical companies, and a global financial services powerhouse and a centre of international banking excellence, Ireland is the European hub for over 1,000 multinational corporations. There are several global giants that offer career opportunities in Ireland, including Microsoft, Google, PayPal, Apple, Twitter, Microsoft, LinkedIn, Pfizer, GSK, and Genzyme.",
  },
  {
    question: "What are the best courses in Ireland?",
    answer:
      "There are several popular courses available to students in Ireland. Students can choose these courses according to their interests. • Computer & Data Science • Data & Business Analytics • Investment Banking & Finance • Pharmaceutical Sciences • Engineering & Construction",
  },
];

export default function IrelandFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Ireland FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`ireland-faq-${index}`}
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
