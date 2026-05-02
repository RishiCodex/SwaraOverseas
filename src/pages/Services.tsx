import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Globe,
  FileCheck,
  BookOpen,
  Award,
  Briefcase,
  Building,
  CreditCard,
  Ticket,
  UserCheck,
  ArrowRight,
} from 'lucide-react';
import ServiceItem from '@/components/services/ServiceItem';

import counselingImg from '@/assets/services/counseling.jpg';
import careerImg from '@/assets/services/career-counselling.jpg';
import universityImg from '@/assets/services/university.jpg';
import applicationImg from '@/assets/services/application.jpg';
import scholarshipImg from '@/assets/services/scholarship.jpg';
import admissionImg from '@/assets/services/admission.jpg';
import coachingImg from '@/assets/services/coaching.jpg';
import visaImg from '@/assets/services/visa.jpg';
import accommodationImg from '@/assets/services/accommodation.jpg';
import airTicketImg from '@/assets/services/air-ticket.jpg';
import bankForexImg from '@/assets/services/bank-forex.jpg';
import interviewImg from '@/assets/services/interview-prep.jpg';
import sopCvLorImg from '@/assets/services/sop-cv-lor.jpg';
import educationLoanImg from '@/assets/services/education-loan.jpg';
import discoverPossibilityImg from '@/assets/services/discover-possibility.png';

const services = [
  {
    id: 'counseling',
    icon: GraduationCap,
    title: 'Coaching',
    highlightWord: 'Coaching',
    image: counselingImg,
    description:
      'Why Visa zone is the best place for Coaching ? The most important step for any one hoping to go to another country for further studies is appearing for the IELTS or PTE.',
    features: [
      'NODE partner of IDP, British Council and Pearson',
      'Certified Faculties with more than 10 years of experience',
      'Limited Students: only 15 to 20 Students in 1 batch for personal attention to each student',
      'Tailor made materials, software and library to achieve required score',
      'Flexible batch Timings and 1 year of validity',
      'Mock Test on every Saturday',
      'Specially designed Mock Tests for final exam',
      'Special tutors for the everyday speaking',
    ],
  },
  {
    id: 'career-counselling',
    icon: Briefcase,
    title: 'Career Counselling',
    highlightWord: 'Counselling',
    image: careerImg,
    description:
      'Everything is available on Google but still you need the Expert for your future so, here we are. Studying abroad is not just an indicator of prestige & quality, it\'s an investment. It allows you to not only broaden your horizon and develop integral skills but also helps you become a good citizen.',
    features: [
      'We understand your career goal',
      'In-depth analyse your entire profile',
      'Understand your budget',
      'Review the admission and visa possibilities',
      'Expert opinion with the multiple options',
      'But at same time, we guide you what would be the best option for your future',
    ],
  },
  {
    id: 'university',
    icon: Globe,
    title: 'Country & University Selection',
    highlightWord: 'Selection',
    image: universityImg,
    description:
      'After understanding your career goal and analysing your profile, our counsellors provide you with their expert opinion and advise. University and country guidance refers to the process of helping students and professionals choose the best universities and countries to pursue their education or career goals.',
    features: [
      'Researching the political, economic and social stability of the country',
      'Assessing the availability and quality of education and research opportunities',
      'Investigating the cost of living and potential earning opportunities',
      'Evaluating the level of English proficiency in the country',
      'Considering cultural and social compatibility with one\'s own values and lifestyle',
      'Reviewing the safety and security situation in the country',
      'Exploring the potential for personal and professional growth',
      'Checking the ease of obtaining work permit post-graduation',
      'Investigating the healthcare system and accessibility of medical facilities in the country',
    ],
  },
  {
    id: 'application',
    icon: FileCheck,
    title: 'Application Assistance',
    highlightWord: 'Assistance',
    image: applicationImg,
    description:
      'Our experts assist you with the entire application process — from filling out forms to writing compelling SOPs and LORs. We ensure your application stands out and meets all university requirements.',
    features: [
      'SOP, LOR, and essay writing support',
      'Application form review and submission',
      'Document checklist and verification',
      'Follow-up with universities on your behalf',
    ],
  },
  {
    id: 'sop-cv-lor',
    icon: FileCheck,
    title: 'SOP CV LOR Assistance',
    highlightWord: 'Assistance',
    image: sopCvLorImg,
    description:
      'Our professional content writers create first-class artefacts that place you high in the candidate pool.',
    features: [
      'Reviewing and editing the Statement of Purpose (SOP)',
      'Assessing the CV and providing advice on how to make it more relevant and comprehensive',
      'Helping to identify and approach potential referees for letters of recommendation',
      'Reviewing and editing the letters of recommendation',
      'Advising on how to tailor the SOP, CV and LOR to the specific university and program',
      'Providing guidance on how to highlight relevant skills, experiences, and achievements',
      'Offering feedback on the overall coherence and flow of the application materials',
      'Helping to ensure that all application materials meet the standard requirements and guidelines',
    ],
  },
  {
    id: 'education-loan',
    icon: CreditCard,
    title: 'Education Loan',
    highlightWord: 'Loan',
    image: educationLoanImg,
    description:
      'We are here to help bridge the financial gap for students, by providing assistance in obtaining education loans. Availing an education loan to study in your dream university has never been easier! Let our experts take care of your loan process while your focus remains on enrolling in your dream university.',
    features: [
      'Explaining the different types of education loans available',
      'Assessing the student\'s financial need and creditworthiness',
      'Identifying and researching potential loan options that align with the student\'s needs and goals',
      'Providing guidance on how to complete and submit loan applications',
      'Reviewing and editing loan application materials, such as financial statements and personal statements',
      'Advising on required documentation and deadlines',
      'Helping with preparation for loan interviews or counselling sessions, if required',
      'Following up on the status of loan applications',
      'Providing guidance on loan acceptance and denial letters',
      'Advising on next steps, such as loan disbursement and repayment plans',
      'Helping with loan consolidation and refinance options',
      'Advising on loan forgiveness and discharge programs',
    ],
  },
  {
    id: 'scholarship',
    icon: Award,
    title: 'Scholarship',
    highlightWord: 'Scholarship',
    image: scholarshipImg,
    description:
      'Get assistance on extra funds and professional guidance on various scholarships offered by international universities',
    features: [
      "Assessing the student's qualifications and eligibility for scholarships",
      "Identifying and researching potential scholarships that align with the student's interests and goals",
      'Providing guidance on how to complete and submit scholarship applications',
      'Reviewing and editing scholarship application materials, such as essays and personal statements',
      'Advising on required documentation and deadlines',
      'Helping with preparation for interviews, if required',
      'Following up on the status of scholarship applications',
      'Helping with the maintenance of scholarship requirements, such as maintaining a certain GPA.',
    ],
  },
  {
    id: 'admission',
    icon: Building,
    title: 'Admission',
    highlightWord: 'Admission',
    image: admissionImg,
    description:
      'We handle the complete admission process for you — from securing offer letters to confirming enrollment. Our direct university partnerships ensure smooth and fast processing.',
    features: [
      'Offer letter processing and follow-up',
      'University enrollment confirmation',
      'Fee payment guidance and support',
      'Pre-CAS and CAS/COE assistance',
    ],
  },
  {
    id: 'coaching',
    icon: BookOpen,
    title: 'Value Addition',
    highlightWord: 'Addition',
    image: coachingImg,
    description:
      'Prepare for IELTS, TOEFL, PTE, and other language proficiency exams with our expert trainers. Our proven coaching strategies help you achieve the scores you need for your dream university.',
    features: [
      'Experienced and certified trainers',
      'Comprehensive study materials and practice tests',
      'Individual weakness analysis and improvement plan',
      'Flexible batch timings and online options',
    ],
  },
  {
    id: 'visa',
    icon: FileCheck,
    title: 'Visa Application',
    highlightWord: 'Application',
    image: visaImg,
    description:
      'End-to-end visa documentation support with a 98% approval rate. We handle everything — from compiling documents to preparing you for the visa interview.',
    features: [
      'Complete documentation checklist and review',
      'Financial documentation and funds guidance',
      'Visa interview preparation and mock sessions',
      'Real-time application tracking and updates',
    ],
  },
  {
    id: 'accommodation',
    icon: Building,
    title: 'Accommodation',
    highlightWord: 'Accommodation',
    image: accommodationImg,
    description:
      'Find your home, away from home. Visa zone help to find your dream student home within your budget with world-class facilities',
    features: [
      'Assisting students in identifying suitable housing options such as university-provided housing, private apartments, or homestay.',
      'Providing information on the cost of living and housing in the destination country.',
      'Helping students arrange viewing appointments for potential housing options.',
      'Assisting with the negotiation of rental agreements and lease contracts.',
      'Providing information on local housing regulations and laws.',
      'Connecting students with local resources such as utility companies and internet providers.',
      'Helping students with move-in logistics such as arranging for furniture rental or purchasing household items.',
      'Offering ongoing support and communication to help students settle into their new accommodation.',
      'Provide assistance in connecting students with other students from their home country who have already settled in the destination country.',
      'Provide assistance in finding short-term accommodation for students arriving before the start of their academic program.',
    ],
  },
  {
    id: 'air-ticket',
    icon: Ticket,
    title: 'Air Ticket & Insurance',
    highlightWord: 'Insurance',
    image: airTicketImg,
    description:
      "Get the best deals on your flight tickets and overseas student insurance after cross checking with multiple services providers",
    features: [
      'Network: We have an extensive network of reliable partners that allow us to provide you with competitive rates for Airticket & Insurance when available. With us, you can save good money on your travel and Insurance when compared with other student travel agencies.',
      'Travel Advisory: we will ensure that you are well prepared for your journey, especially if there are any travel restrictions or concerns.',
      'Travel Rescheduling: we provides relief in the event of flight delay, cancellation, rescheduling or any other travel disruptions. We can assist you in putting into motion the necessary procedures to ensure your safety and security.',
      'Evacuation & Repatriation: Should you encounter a medical emergency during your travel, Visa zone will provide the necessary assistance to ensure your safety and security.',
      'Airport Pick up: We provide you a smooth journey from the airport to your destination campus with advance booking',
      "Overseas Student Insurance: It's advisable to buy Overseas Student Insurance from India itself as it's very cheaper compare to medical insurance available in abroad. Again this insurance will not cover only your medical but it would cover your travel insurance like flight delay or cancellation; delay or missing baggage, life insurance, dentistry, family visit in emergency, cover of university's fees incase of lose of sponsor etc.",
    ],
  },
  {
    id: 'bank-forex',
    icon: CreditCard,
    title: 'Forex Services',
    highlightWord: 'Forex',
    image: bankForexImg,
    description:
      'One stop solution for Fees transfer to University, Travel Currency Card, Foreign Currency, Flywire, Wester Union with the best possible rates',
    features: [
      'Provide information and resources on currency exchange options for students, such as banks and foreign currency exchange bureaus with the best forex rates.',
      'Offer assistance in obtaining a travel currency card, which can be used internationally and may offer favourable exchange rates.',
      'Facilitate the process of transferring fees to the university by providing information on international wire transfer services and the necessary documentation.',
      'Help students understand and comply with any regulations or requirements for obtaining and using foreign currency in their destination country.',
      'Assist students in finding the best way to carry currency, including a debit card, credit card, travel currency card etc.',
      'Suggesting students to check with the university regarding any restrictions on currency exchange.',
    ],
  },
  {
    id: 'interview-prep',
    icon: UserCheck,
    title: 'Interview Preparation & Visa Application',
    highlightWord: 'Visa Application',
    image: interviewImg,
    description:
      'Be fully prepared for your visa interview with our expert mock sessions. We simulate real interview scenarios and coach you on the best responses to ensure confidence and success.',
    features: [
      'Mock visa interview sessions',
      'Common questions and best answer strategies',
      'Body language and communication coaching',
      'Country-specific interview preparation',
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="bg-hero-gradient text-white py-20">
          <div className="container-custom">
            <div className="max-w-3xl">
              <span className="inline-block text-gold font-semibold mb-4 tracking-wider uppercase">
                Our Services
              </span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Complete Support for Your{' '}
                <span className="text-gold">International Journey</span>
              </h1>
              <p className="text-white/80 text-lg md:text-xl">
                From your first consultation to settling in your dream
                destination, we provide comprehensive support at every step.
              </p>
            </div>
          </div>
        </section>

        {/* Services List */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="divide-y divide-border">
              {services.map((service, index) => (
                <ServiceItem
                  key={service.id}
                  {...service}
                  reversed={index % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Discover Possibility */}
        <section className="pb-20">
          <div className="container-custom">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
                <h2 className="font-serif text-3xl font-bold text-foreground mb-2">Discover the possibility . . .</h2>
                <p className="text-accent text-sm mb-6">Drop us a line &amp; one of our experts will get in touch with you shortly</p>

                <form className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input className="h-11 rounded-md border border-border bg-background px-3 text-sm" placeholder="Name*" />
                    <input className="h-11 rounded-md border border-border bg-background px-3 text-sm" placeholder="Phone*" />
                  </div>
                  <input className="h-11 rounded-md border border-border bg-background px-3 text-sm w-full" placeholder="Email*" />
                  <input className="h-11 rounded-md border border-border bg-background px-3 text-sm w-full" placeholder="Which coaching are you planning to attend?" />
                  <input className="h-11 rounded-md border border-border bg-background px-3 text-sm w-full" placeholder="Which country are you planning to study in?" />
                  <textarea className="min-h-[110px] rounded-md border border-border bg-background px-3 py-2 text-sm w-full resize-none" placeholder="Message*" />
                  <Button variant="gold" size="lg" className="w-full" type="button">
                    Submit
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </form>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-lg border border-border">
                <img
                  src={discoverPossibilityImg}
                  alt="Discover the possibility form"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-hero-gradient text-white">
          <div className="container-custom text-center">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-6">
              Need Help Choosing the Right Service?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Our expert counselors are here to guide you. Book a free
              consultation to discuss your specific needs and goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/book-counseling">
                  Book Free Consultation
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="hero-outline" size="lg" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
