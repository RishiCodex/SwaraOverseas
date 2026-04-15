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

const services = [
  {
    id: 'counseling',
    icon: GraduationCap,
    title: 'Counseling',
    highlightWord: 'Counseling',
    image: counselingImg,
    description:
      'We provide free study abroad counseling for higher education overseas. Our visa consultants guide you through the complete process — from choosing the right country and university to understanding admission requirements and timelines.',
    features: [
      'One-on-one personalized counseling sessions',
      'Profile evaluation and gap analysis',
      'Country-specific guidance based on your goals',
      'Application timeline and budget planning',
    ],
  },
  {
    id: 'career-counselling',
    icon: Briefcase,
    title: 'Career Counselling',
    highlightWord: 'Counselling',
    image: careerImg,
    description:
      'Starting out or making a career change? Our career counselors help you identify the right course and career path aligned with your interests, skills, and market demand across global destinations.',
    features: [
      'Psychometric and aptitude testing',
      'Industry-aligned course recommendations',
      'Career path mapping and mentoring',
      'ROI analysis of study programs',
    ],
  },
  {
    id: 'university',
    icon: Globe,
    title: 'Country & University Selection',
    highlightWord: 'Selection',
    image: universityImg,
    description:
      'Confused about where to study? We help you shortlist the best countries and universities that match your profile, preferences, and budget. Access our database of 500+ partner universities worldwide.',
    features: [
      'Analysis of top universities by ranking and location',
      'Course matching based on your interests',
      'Admission requirements and eligibility check',
      'Comparative analysis of study destinations',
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
    id: 'scholarship',
    icon: Award,
    title: 'Scholarship Guidance',
    highlightWord: 'Guidance',
    image: scholarshipImg,
    description:
      'Maximize your chances of securing scholarships worth thousands of dollars. We help identify scholarships you qualify for and assist in preparing winning applications.',
    features: [
      'Scholarship database access and eligibility matching',
      'Application essay and interview coaching',
      'Merit-based and need-based scholarship hunting',
      'Financial aid counseling and budget planning',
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
      'Finding the right place to stay is crucial. We assist you with on-campus and off-campus accommodation options so you can settle comfortably at your destination.',
    features: [
      'University hostel and dormitory booking',
      'Off-campus housing recommendations',
      'Roommate matching assistance',
      'Safety and locality guidance',
    ],
  },
  {
    id: 'air-ticket',
    icon: Ticket,
    title: 'Air Ticket & Insurance',
    highlightWord: 'Insurance',
    image: airTicketImg,
    description:
      'We help you book the best flight deals and secure comprehensive travel and health insurance for your journey abroad. Travel stress-free with everything arranged.',
    features: [
      'Best airfare deals and group booking discounts',
      'Travel insurance coverage guidance',
      'Health insurance as per university/country requirements',
      'Excess baggage and travel tips',
    ],
  },
  {
    id: 'bank-forex',
    icon: CreditCard,
    title: 'Bank & Forex',
    highlightWord: 'Forex',
    image: bankForexImg,
    description:
      'Navigate international banking and foreign exchange with ease. We guide you through opening bank accounts, transferring funds, and getting the best forex rates.',
    features: [
      'International bank account opening assistance',
      'Foreign exchange at competitive rates',
      'Education loan guidance and documentation',
      'Forex card and wire transfer support',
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
