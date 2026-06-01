import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Globe,
  FileCheck,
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
import visaImg from '@/assets/services/visa.jpg';
import accommodationImg from '@/assets/services/accommodation.jpg';
import airTicketImg from '@/assets/services/air-ticket.jpg';
import bankForexImg from '@/assets/services/bank-forex.jpg';
import interviewImg from '@/assets/services/interview-prep.jpg';
import sopCvLorImg from '@/assets/services/sop-cv-lor.jpg';
import educationLoanImg from '@/assets/services/education-loan.jpg';


const services = [
  {
    id: 'counseling',
    icon: GraduationCap,
    title: 'Online Coaching',
    highlightWord: 'Coaching',
    image: counselingImg,
    description:
      'Why Swara Overseas is the best place for Online Coaching? The most important step for anyone hoping to go to another country for further studies is preparing for the right exam with the right guidance.',
    features: [
      '100% Online Classes – Learn from the comfort of your home',
      'Experienced & Certified Faculties with more than 10 years of expertise',
      'Small Batch Sizes: Limited to 15–20 students for personalized attention',
      'Interactive Live Classes with real-time doubt solving',
      'Comprehensive Study Materials and Resources',
      'Flexible Batch Timings and 1 year of validity',
      'Regular Mock Tests with detailed performance analysis',
      'Specially designed Mock Tests for final exam',
      'Special focus on all modules: Listening, Reading, Writing & Speaking',
      'Dedicated Support – We’re with you at every step',
    ],
    exams: [
      { name: 'IELTS', colorClass: 'text-red-600 border-red-200' },
      { name: 'GRE', colorClass: 'text-blue-800 border-blue-200' },
      { name: 'GMAT', colorClass: 'text-neutral-900 border-neutral-200' },
      { name: 'SAT', colorClass: 'text-sky-500 border-sky-200' },
      { name: 'TOEFL', colorClass: 'text-teal-600 border-teal-200' },
      { name: 'PTE', colorClass: 'text-orange-500 border-orange-200' },
      { name: 'Duolingo English Test', colorClass: 'text-green-600 border-green-200 text-xs md:text-sm' },
    ],
    languages: [
      { name: 'German A1', flagCode: 'de' },
      { name: 'French A1', flagCode: 'fr' },
      { name: 'Japanese N5 Level', flagCode: 'jp' },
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
      'We ensure that your application is sent across after thorough review and aim to get you an offer letter from the university of your choice',
    features: [
      'Assisting with the application process, including completing forms, essays and personal statements',
      'Reviewing and editing application materials',
      'Providing guidance on obtaining and submitting required documents, such as transcripts, test scores, and letters of recommendation',
      'Advising on application deadlines and timelines',
      'Helping with preparation for interviews and tests (if required)',
      'Communicating with university or program representatives on behalf of the student',
      'Following up on the status of the application',
      'Providing guidance on enrollment and acceptance letters',
      'Advising on next steps, such as visa application and pre-departure preparations.',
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
    id: 'visa',
    icon: FileCheck,
    title: 'Visa Guidance',
    highlightWord: 'Guidance',
    image: visaImg,
    description:
      'This is the most crucial step. Our experience and free support will help you to navigate through the complexities of visa requirements for the procedure increasing chance of success',
    features: [
      'Providing detailed information and guidance on the visa application process and requirements.',
      'Gathering the necessary documents and preparing them in the correct format',
      'Especially expert guidance for SOP and Financial documents for successful visa process',
      'Completing the visa application form accurately and completely',
      'Helping students schedule the medical appointments and required documents',
      'Helping students schedule and prepare for visa interviews',
      'Providing ongoing support and communication with the university and embassy throughout the visa process',
      'Understanding the processing time and checking the status of your application',
      'Offering additional services such as visa fee payment and courier service for submitting the application',
      'Tips for a successful application, including common mistakes to avoid',
      'Troubleshooting common issues such as denied applications and how to appeal',
      'Information on legal representation and where to seek help if needed.',
    ],
  },
  {
    id: 'accommodation',
    icon: Building,
    title: 'Accommodation',
    highlightWord: 'Accommodation',
    image: accommodationImg,
    description:
      'Find your home, away from home. Swara Overseas helps to find your dream student home within your budget with world-class facilities',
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
      'Evacuation & Repatriation: Should you encounter a medical emergency during your travel, Swara Overseas will provide the necessary assistance to ensure your safety and security.',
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
    title: 'Interview Preparation & Visa Guidance',
    highlightWord: 'Visa Guidance',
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
