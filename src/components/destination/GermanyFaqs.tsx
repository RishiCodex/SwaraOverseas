import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'What is free education in Germany?',
    answer:
      "Education at state funded institutions is usually free or highly subsidised with very nominal tuition fees. However, the private institutions do charge tuition fees for bachelor's and master's degree programmes in Germany",
  },
  {
    question: 'Is it essential to know German to study in Germany?',
    answer:
      'You need not know German if you intend on enrolling in an international degree programme which would be taught in English. However, it is recommended that you learn German language at the earliest as it will help improve social acceptability and will be an added advantage in getting part time jobs while study in germany and full time jobs on completing the course.',
  },
  {
    question:
      'Is there any difference between the Technical Universities and the Universities of Applied Sciences?',
    answer:
      "The Technical Universities (Technische Universität, TU) mainly impart theoretical knowledge. The courses are very academically inclined with varied subject groups. At a university, you can also pursue a doctorate (doctoral degree) which is not possible in a University of Applied Sciences. Universities of Applied Sciences (Fachhochschule) offer practice-oriented academic courses. The focus is more on professional application rather than theory and the training is adapted to the requirements of professional life. As at universities, the first degree is the bachelor's and the second is the master's. The range of subjects comprise fields such as technology, economics, social work or medicine. During the practical phases, which form part of the course and may last for one or more semesters, the focus is on work placements and project phases at companies in Germany and abroad.",
  },
  {
    question: 'Where can I find information about Internships in Germany?',
    answer:
      'There are multiple ways to search for internships. Ask your University: There are career offices within the campus which help students get internships. A lot of the research is normally going on at the universities and openings are available and offered through the university to students. Go online: There are numerous websites dedicated to internship listings that can help a student to find an internship easily. Go through an Organization: There are organizations dedicated to facilitate students’ internships in Germany. Network: Professors, other students, family friends, etc., can help you find a good internship. Job Fairs: You can attend job fairs which not only cater to prospective employees but also to prospective interns.',
  },
  {
    question: 'Does Germany offer a post study work visa?',
    answer:
      'On completion of their studies, students from non-EU countries who wish to stay back and take up full-time gainful employment may extend their residence permit for up to 18 months to find work relating to their area of study in Germany.',
  },
];

export default function GermanyFaqs() {
  return (
    <section className="bg-secondary/20 pt-0 pb-16 md:pb-24">
      <div className="container-custom scroll-reveal">
        <div className="mx-auto max-w-4xl">
          <h2 className="mb-8 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
            Study in Germany FAQs
          </h2>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={faq.question}
                value={`germany-faq-${index}`}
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
