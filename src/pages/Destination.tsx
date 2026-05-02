import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { destinations, EUROPE_COUNTRY_DETAIL_SLUGS, ASIA_COUNTRY_DETAIL_SLUGS } from '@/data/destinations';
import { DollarSign, Clock, Briefcase, ChevronRight, Star, Globe, Plane } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import NotFound from './NotFound';

import usaImg from '@/assets/countries/usa.jpg';
import USACostTable from '@/components/destination/USACostTable';
import USACareersInsights from '@/components/destination/USACareersInsights';
import USAPopularCourses from '@/components/destination/USAPopularCourses';
import USAFaqs from '@/components/destination/USAFaqs';
import CanadaPopularCourses from '@/components/destination/CanadaPopularCourses';
import CanadaCostInsights from '@/components/destination/CanadaCostInsights';
import AustraliaCostInsights from '@/components/destination/AustraliaCostInsights';
import AustraliaPopularCourses from '@/components/destination/AustraliaPopularCourses';
import NewZealandCostInsights from '@/components/destination/NewZealandCostInsights';
import NewZealandPopularCourses from '@/components/destination/NewZealandPopularCourses';
import UKCostInsights from '@/components/destination/UKCostInsights';
import UKPopularCourses from '@/components/destination/UKPopularCourses';
import UKFaqs from '@/components/destination/UKFaqs';
import CanadaFaqs from '@/components/destination/CanadaFaqs';
import AustraliaFaqs from '@/components/destination/AustraliaFaqs';
import NewZealandFaqs from '@/components/destination/NewZealandFaqs';
import FranceCostInsights from '@/components/destination/FranceCostInsights';
import GermanyCostInsights from '@/components/destination/GermanyCostInsights';
import GermanyFaqs from '@/components/destination/GermanyFaqs';
import GermanyPopularCourses from '@/components/destination/GermanyPopularCourses';
import NetherlandsCostInsights from '@/components/destination/NetherlandsCostInsights';
import SwedenCostInsights from '@/components/destination/SwedenCostInsights';
import AustriaCostInsights from '@/components/destination/AustriaCostInsights';
import DenmarkCostInsights from '@/components/destination/DenmarkCostInsights';
import FinlandCostInsights from '@/components/destination/FinlandCostInsights';
import SwitzerlandCostInsights from '@/components/destination/SwitzerlandCostInsights';
import CyprusCostInsights from '@/components/destination/CyprusCostInsights';
import MaltaCostInsights from '@/components/destination/MaltaCostInsights';
import GeorgiaCostInsights from '@/components/destination/GeorgiaCostInsights';
import MonacoCostInsights from '@/components/destination/MonacoCostInsights';
import GreeceCostInsights from '@/components/destination/GreeceCostInsights';
import TurkeyCostInsights from '@/components/destination/TurkeyCostInsights';
import FrancePopularCourses from '@/components/destination/FrancePopularCourses';
import NetherlandsPopularCourses from '@/components/destination/NetherlandsPopularCourses';
import NetherlandsFaqs from '@/components/destination/NetherlandsFaqs';
import FranceFaqs from '@/components/destination/FranceFaqs';
import SwedenPopularCourses from '@/components/destination/SwedenPopularCourses';
import SwedenFaqs from '@/components/destination/SwedenFaqs';
import AustriaPopularCourses from '@/components/destination/AustriaPopularCourses';
import DenmarkPopularCourses from '@/components/destination/DenmarkPopularCourses';
import FinlandPopularCourses from '@/components/destination/FinlandPopularCourses';
import FinlandFaqs from '@/components/destination/FinlandFaqs';
import SwitzerlandPopularCourses from '@/components/destination/SwitzerlandPopularCourses';
import SwitzerlandFaqs from '@/components/destination/SwitzerlandFaqs';
import CyprusPopularCourses from '@/components/destination/CyprusPopularCourses';
import CyprusFaqs from '@/components/destination/CyprusFaqs';
import MaltaPopularCourses from '@/components/destination/MaltaPopularCourses';
import MaltaFaqs from '@/components/destination/MaltaFaqs';
import MauritiusPopularCourses from '@/components/destination/MauritiusPopularCourses';
import MauritiusFaqs from '@/components/destination/MauritiusFaqs';
import VietnamPopularCourses from '@/components/destination/VietnamPopularCourses';
import VietnamFaqs from '@/components/destination/VietnamFaqs';
import GeorgiaPopularCourses from '@/components/destination/GeorgiaPopularCourses';
import MonacoPopularCourses from '@/components/destination/MonacoPopularCourses';
import GreecePopularCourses from '@/components/destination/GreecePopularCourses';
import TurkeyPopularCourses from '@/components/destination/TurkeyPopularCourses';
import ChinaPopularCourses from '@/components/destination/ChinaPopularCourses';
import ChinaFaqs from '@/components/destination/ChinaFaqs';
import SouthKoreaPopularCourses from '@/components/destination/SouthKoreaPopularCourses';
import EuropeCountryCostInsights from '@/components/destination/EuropeCountryCostInsights';
import SingaporeCostInsights from '@/components/destination/SingaporeCostInsights';
import SingaporePopularUniversities from '@/components/destination/SingaporePopularUniversities';
import SingaporeCoursesAndLinks from '@/components/destination/SingaporeCoursesAndLinks';
import SingaporeFaqs from '@/components/destination/SingaporeFaqs';
import MalaysiaCostInsights from '@/components/destination/MalaysiaCostInsights';
import CountryCostInsights from '@/components/destination/CountryCostInsights';
import MalaysiaPopularUniversities from '@/components/destination/MalaysiaPopularUniversities';
import MalaysiaCoursesAndLinks from '@/components/destination/MalaysiaCoursesAndLinks';
import MalaysiaFaqs from '@/components/destination/MalaysiaFaqs';
import JapanStudyOverview from '@/components/destination/JapanStudyOverview';
import VietnamStudyOverview from '@/components/destination/VietnamStudyOverview';
import JapanCostInsights from '@/components/destination/JapanCostInsights';
import JapanPopularUniversities from '@/components/destination/JapanPopularUniversities';
import JapanPopularCourses from '@/components/destination/JapanPopularCourses';
import MauritiusStudyOverview from '@/components/destination/MauritiusStudyOverview';
import UAEStudyOverview from '@/components/destination/UAEStudyOverview';
import UAESharjahSection from '@/components/destination/UAESharjahSection';
import UAEAbuDhabiSection from '@/components/destination/UAEAbuDhabiSection';
import UAERasAlKhaimahSection from '@/components/destination/UAERasAlKhaimahSection';
import UAEAjmanSection from '@/components/destination/UAEAjmanSection';
import UAEHeroSection from '@/components/destination/UAEHeroSection';
import EuropeCountries, { europeCountries } from '@/components/destination/EuropeCountries';
import AsiaCountries, { asiaCountries } from '@/components/destination/AsiaCountries';
import ukImg from '@/assets/countries/uk.jpg';
import canadaImg from '@/assets/countries/canada.jpg';
import australiaImg from '@/assets/countries/australia.jpg';
import newZealandImg from '@/assets/countries/new-zealand.png';
import germanyImg from '@/assets/countries/germany.jpg';
import europeImg from '@/assets/countries/europe.jpg';
import dubaiImg from '@/assets/countries/dubai.jpg';
import ajmanImg from '@/assets/countries/ajman.png';
import sharjahImg from '@/assets/countries/sharjah.png';
import abuDhabiImg from '@/assets/countries/abu-dhabi.png';
import singaporeImg from '@/assets/countries/singapore.jpg';
import malaysiaImg from '@/assets/countries/malaysia.png';
import vietnamImg from '@/assets/countries/vietnam.png';
import vietnamScenicImg from '@/assets/countries/vietnam-scenic.png';
import vietnamTempleImg from '@/assets/countries/vietnam-temple.png';
import southKoreaImg from '@/assets/countries/south-korea.png';
import southKoreaFlagImg from '@/assets/countries/south-korea-flag.png';
import chinaImg from '@/assets/countries/china.png';
import chinaCityImg from '@/assets/countries/china-city.png';
import chinaCityImg2 from '@/assets/countries/china-city-2.png';
import mauritiusImg from '@/assets/countries/mauritius.png';
import mauritiusTempleImg from '@/assets/countries/mauritius-temple.png';
import mauritiusCityNightImg from '@/assets/countries/mauritius-city-night.png';
import thailandImg from '@/assets/countries/thailand.png';
import netherlandsHeroImg from '@/assets/countries/netherlands-hero.jpg';
import swedenHeroImg from '@/assets/countries/sweden-hero.jpg';
import austriaHeroImg from '@/assets/countries/austria-hero.jpg';
import denmarkHeroImg from '@/assets/countries/denmark-hero.jpg';
import finlandHeroImg from '@/assets/countries/finland-hero.jpg';
import cyprusHeroImg from '@/assets/countries/cyprus-hero.jpg';
import switzerlandHeroImg from '@/assets/countries/switzerland-hero.jpg';
import maltaHeroImg from '@/assets/countries/malta-hero.jpg';
import georgiaHeroImg from '@/assets/countries/georgia-hero.jpg';
import monacoHeroImg from '@/assets/countries/monaco-hero.jpg';
import greeceHeroImg from '@/assets/countries/greece-hero.jpg';
import turkeyHeroImg from '@/assets/countries/turkey-hero.jpg';
import saudiArabiaImg from '@/assets/countries/saudi-arabia.png';
import japanImg from '@/assets/countries/japan.png';
import indonesiaImg from '@/assets/countries/indonesia.png';
import kazakhstanImg from '@/assets/countries/kazakhstan.png';
import sriLankaImg from '@/assets/countries/sri-lanka.png';
import uconnLogo from '@/assets/universities/uconn.png';
import maheAuaLogo from '@/assets/universities/mahe-aua.png';
import johnsHopkinsLogo from '@/assets/universities/johns-hopkins.png';
import arizonaStateLogo from '@/assets/universities/arizona-state.png';
import umassAmherstLogo from '@/assets/universities/umass-amherst.png';
import chitkaraAsuLogo from '@/assets/universities/chitkara-asu.png';
import ucrLogo from '@/assets/universities/ucr.png';
import virginiaTechLogo from '@/assets/universities/virginia-tech.png';
import tennesseeLogo from '@/assets/universities/tennessee.png';
import usfLogo from '@/assets/universities/usf.png';
import bristolLogo from '@/assets/universities/bristol.png';
import birminghamLogo from '@/assets/universities/birmingham.png';
import glasgowLogo from '@/assets/universities/glasgow.png';
import rmitVietnamLogo from '@/assets/universities/rmit-vietnam.png';
import buvVietnamLogo from '@/assets/universities/buv-vietnam.png';
import keiserVietnamLogo from '@/assets/universities/keiser-vietnam.png';
import nottinghamNingboLogo from '@/assets/universities/nottingham-ningbo.png';
import skemaBusinessSchoolLogo from '@/assets/universities/skema-business-school.png';
import cityUniversityOfMacauLogo from '@/assets/universities/city-university-of-macau.png';
import unitedInternationalCollegeLogo from '@/assets/universities/united-international-college.png';
import universityOfMauritiusLogo from '@/assets/universities/university-of-mauritius.png';
import middlesexMauritiusLogo from '@/assets/universities/middlesex-university-mauritius.png';
import iclaKofuLogo from '@/assets/universities/icla-kofu.png';
import universityOfIdahoLogo from '@/assets/universities/university-of-idaho.png';
import tokyoInternationalUniversityLogo from '@/assets/universities/tokyo-international-university.png';
import kudanInstituteTokyoLogo from '@/assets/universities/kudan-institute-tokyo.png';
import uclanMauritiusLogo from '@/assets/universities/uclan-mauritius.png';
import africanLeadershipUniversityLogo from '@/assets/universities/african-leadership-university.png';
import woosongUniversityLogo from '@/assets/universities/woosong-university.png';
import kyungdongUniversityLogo from '@/assets/universities/kyungdong-university.png';
import catholicKwandongUniversityLogo from '@/assets/universities/catholic-kwandong-university.png';
import koreanBibleUniversityLogo from '@/assets/universities/korean-bible-university.png';
import kangwonNationalUniversityLogo from '@/assets/universities/kangwon-national-university.png';
import hanilUniversityLogo from '@/assets/universities/hanil-university.png';
import assistUniversityLogo from '@/assets/universities/assist-university.png';
import kimpoUniversityLogo from '@/assets/universities/kimpo-university.png';
import janganUniversityLogo from '@/assets/universities/jangan-university.png';
import leCordonBleuSookmyungLogo from '@/assets/universities/le-cordon-bleu-sookmyung.png';
import emlyonBusinessSchoolLogo from '@/assets/universities/emlyon-business-school.png';
import neomaBusinessSchoolLogo from '@/assets/universities/neoma-business-school.png';
import exceliaGroupLogo from '@/assets/universities/excelia-group.png';
import parisSchoolOfBusinessLogo from '@/assets/universities/paris-school-of-business.png';
import emStrasbourgBusinessSchoolLogo from '@/assets/universities/em-strasbourg-business-school.png';
import rennesSchoolOfBusinessLogo from '@/assets/universities/rennes-school-of-business.png';
import montpellierBusinessSchoolLogo from '@/assets/universities/montpellier-business-school.png';
import icnBusinessSchoolLogo from '@/assets/universities/icn-business-school.png';
import esscaSchoolOfManagementLogo from '@/assets/universities/essca-school-of-management.png';
import constructorUniversityLogo from '@/assets/universities/constructor-university.png';
import steinbeisUniversityBerlinLogo from '@/assets/universities/steinbeis-university-berlin.png';
import hhlLeipzigLogo from '@/assets/universities/hhl-leipzig.png';
import srhUniversityGermanyLogo from '@/assets/universities/srh-university-germany.png';
import srhHaarlemUniversityLogo from '@/assets/universities/srh-haarlem-university.png';
import srhFernhochschuleRiedlingenLogo from '@/assets/universities/srh-fernhochschule-riedlingen.png';
import nitHamburgLogo from '@/assets/universities/nit-hamburg.png';
import tuhhHamburgLogo from '@/assets/universities/tuhh-hamburg.png';
import fomHochschuleEssenLogo from '@/assets/universities/fom-hochschule-essen.png';
import ebsUniversityWiesbadenLogo from '@/assets/universities/ebs-university-wiesbaden.png';
import ismDortmundLogo from '@/assets/universities/ism-dortmund.png';
import erasmusUniversityRotterdamLogo from '@/assets/universities/erasmus-university-rotterdam.png';
import universityOfTwenteEnschedeLogo from '@/assets/universities/university-of-twente-enschede.png';
import radboudUniversityNijmegenLogo from '@/assets/universities/radboud-university-nijmegen.png';
import wittenborgUniversityAppliedSciencesLogo from '@/assets/universities/wittenborg-university-applied-sciences.png';
import websterUniversityLeidenLogo from '@/assets/universities/webster-university-leiden.png';
import tioBusinessSchoolUtrechtLogo from '@/assets/universities/tio-business-school-utrecht.png';
import theHagueUniversityHagueLogo from '@/assets/universities/the-hague-university-hague.png';
import universityAppliedSciencesEuropeAmsterdamLogo from '@/assets/universities/university-applied-sciences-europe-amsterdam.png';
import linnaeusUniversityLogo from '@/assets/universities/linnaeus-university-logo.png';
import universityOfSkovdeLogo from '@/assets/universities/university-of-skovde-logo.png';
import halmstadUniversityLogo from '@/assets/universities/halmstad-university-logo.png';
import universityWestLogo from '@/assets/universities/university-west-logo.png';
import jonkopingUniversityLogo from '@/assets/universities/jonkoping-university-logo.png';
import dalarnaUniversityLogo from '@/assets/universities/dalarna-university-logo.png';
import kristianstadUniversityLogo from '@/assets/universities/kristianstad-university-logo.png';
import karlstadUniversityLogo from '@/assets/universities/karlstad-university-logo.png';
import hyperIslandUniversityLogo from '@/assets/universities/hyper-island-university-logo.png';
import modulUniversityLogo from '@/assets/universities/modul-university-logo.png';
import ibsViennaLogo from '@/assets/universities/ibs-vienna-logo.png';
import websterViennaPrivateUniversityLogo from '@/assets/universities/webster-vienna-private-university-logo.png';
import universityOfSustainabilityCharlotteFreseniusLogo from '@/assets/universities/university-of-sustainability-charlotte-fresenius-logo.png';
import universityOfSouthernDenmarkLogo from '@/assets/universities/university-of-southern-denmark-logo.png';
import internationalBusinessAcademyKoldingLogo from '@/assets/universities/international-business-academy-kolding-logo.png';
import viaUniversityCollegeLogo from '@/assets/universities/via-university-college-logo.png';
import aaltoUniversityLogo from '@/assets/universities/aalto-university-logo.png';
import universityOfTurkuLogo from '@/assets/universities/university-of-turku-logo.png';
import lutUniversityLogo from '@/assets/universities/lut-university-logo.png';
import tampereUniversityLogo from '@/assets/universities/tampere-university-logo.png';
import universityOfJyvaskylaLogo from '@/assets/universities/university-of-jyvaskyla-logo.png';
import tampereUniversityOfAppliedSciencesTamkLogo from '@/assets/universities/tampere-university-of-applied-sciences-tamk-logo.png';
import kajaaniUniversityOfAppliedSciencesKamkLogo from '@/assets/universities/kajaani-university-of-applied-sciences-kamk-logo.png';
import turkuUniversityOfAppliedSciencesLogo from '@/assets/universities/turku-university-of-applied-sciences-logo.png';
import universityOfEasternFinlandLogo from '@/assets/universities/university-of-eastern-finland-logo.png';
import labUniversityOfAppliedSciencesLogo from '@/assets/universities/lab-university-of-applied-sciences-logo.png';
import universityOfZurichZurichOnlyPgLogo from '@/assets/universities/university-of-zurich-zurich-only-pg-logo.png';
import glionInstituteOfHigherEducationMontreuxLogo from '@/assets/universities/glion-institute-of-higher-education-montreux-logo.png';
import euBusinessSchoolMontreuxGenevaLogo from '@/assets/universities/eu-business-school-montreux-geneva-logo.png';
import businessHotelManagementSchoolBhmsLucerneLogo from '@/assets/universities/business-hotel-management-school-bhms-lucerne-logo.png';
import swissHotelManagementSchoolShmsMontreuxLeysinLogo from '@/assets/universities/swiss-hotel-management-school-shms-montreux-leysin-logo.png';
import genevaBusinessSchoolGenevaLogo from '@/assets/universities/geneva-business-school-geneva-logo.png';
import websterUniversityGenevaGenevaLogo from '@/assets/universities/webster-university-geneva-geneva-logo.png';
import swissSchoolOfBusinessAndManagementSsbmGenevaLogo from '@/assets/universities/swiss-school-of-business-and-management-ssbm-geneva-logo.png';
import internationalManagementInstituteImiKastanienbaumLuzernLogo from '@/assets/universities/international-management-institute-imi-kastanienbaum-luzern-logo.png';
import cesarRitzMontreuxLogo from '@/assets/universities/cesar-ritz-montreux-logo.png';
import universityOfNicosiaNicosiaLogo from '@/assets/universities/university-of-nicosia-nicosia-logo.png';
import universityOfLimassolNicosiaLogo from '@/assets/universities/university-of-limassol-nicosia-logo.png';
import universityOfCentralLancashireUclanPylaLogo from '@/assets/universities/university-of-central-lancashire-uclan-pyla-logo.png';
import frederickUniversityNicosiaLogo from '@/assets/universities/frederick-university-nicosia-logo.png';
import neapolisUniversityPafosPafosLogo from '@/assets/universities/neapolis-university-pafos-pafos-logo.png';
import queenMaryUniversityOfLondonMaltaCampusLogo from '@/assets/universities/queen-mary-university-of-london-malta-campus-logo.png';
import ideaAcademyMaltaLogo from '@/assets/universities/idea-academy-malta-logo.png';
import ascenciaBusinessSchoolMaltaLogo from '@/assets/universities/ascencia-business-school-malta-logo.png';
import londonSchoolOfCommerceMaltaCampusLogo from '@/assets/universities/london-school-of-commerce-malta-campus-logo.png';
import globalCollegeMaltaLogo from '@/assets/universities/global-college-malta-logo.png';
import saintMartinsInstituteOfHigherEducationLogo from '@/assets/universities/saint-martins-institute-of-higher-education-logo.png';
import globalBusinessSchoolGbsMaltaCampusLogo from '@/assets/universities/global-business-school-gbs-malta-campus-logo.png';
import learnkeyTrainingInstituteLogo from '@/assets/universities/learnkey-training-institute-logo.png';
import yhankInstituteMaltaLogo from '@/assets/universities/yhank-institute-malta-logo.png';
import europeanBusinessSchoolMaltaLogo from '@/assets/universities/european-business-school-malta-logo.png';
import batumiMedicalUniversityLogo from '@/assets/universities/batumi-medical-university-logo.png';
import caucasusUniversityExceptStudentsFromKeralaLogo from '@/assets/universities/caucasus-university-except-students-from-kerala-logo.png';
import tbilisiMedicalAcademyLogo from '@/assets/universities/tbilisi-medical-academy-logo.png';
import internationalBlackSeaUniversityLogo from '@/assets/universities/international-black-sea-university-logo.png';
import davidTvildianiMedicalUniversityTbilisiExceptStudentsFromGujaratLogo from '@/assets/universities/david-tvildiani-medical-university-tbilisi-except-students-from-gujarat-logo.png';
import grigolRobakidzeUniversityLogo from '@/assets/universities/grigol-robakidze-university-logo.png';
import georgianNationalUniversityLogo from '@/assets/universities/georgian-national-university-logo.png';
import alteUniversityLogo from '@/assets/universities/alte-university-logo.png';
import websterUniversityLogo from '@/assets/universities/webster-university-logo.png';
import internationalUniversityOfMonacoMonacoLogo from '@/assets/universities/international-university-of-monaco-monaco-logo.png';
import websterUniversityAthensLogo from '@/assets/universities/webster-university-athens-logo.png';
import theAmericanCollegeOfGreeceLogo from '@/assets/universities/the-american-college-of-greece-logo.png';
import istinyeUniversityLogo from '@/assets/universities/istinye-university-logo.png';
import bahcesehirUniversityLogo from '@/assets/universities/bahcesehir-university-logo.png';

const countryImages: Record<string, string> = {
  usa: usaImg,
  uk: ukImg,
  canada: canadaImg,
  australia: australiaImg,
  'new-zealand': newZealandImg,
  germany: germanyImg,
  asia: singaporeImg,
  europe: europeImg,
  dubai: dubaiImg,
  'ras-al-khaimah': dubaiImg,
  ajman: ajmanImg,
  sharjah: sharjahImg,
  'abu-dhabi': abuDhabiImg,
  singapore: singaporeImg,
  malaysia: malaysiaImg,
  japan: japanImg,
  mauritius: mauritiusImg,
  vietnam: vietnamImg,
  china: chinaImg,
  'south-korea': southKoreaImg,
  indonesia: indonesiaImg,
  'sri-lanka': sriLankaImg,
  'saudi-arabia': saudiArabiaImg,
  kazakhstan: kazakhstanImg,
  thailand: thailandImg,
  france: europeImg,
  netherlands: netherlandsHeroImg,
  sweden: swedenHeroImg,
  austria: austriaHeroImg,
  denmark: denmarkHeroImg,
  finland: finlandHeroImg,
  italy: europeImg,
  hungary: europeImg,
  switzerland: switzerlandHeroImg,
  spain: europeImg,
  lithuania: europeImg,
  poland: europeImg,
  cyprus: cyprusHeroImg,
  malta: maltaHeroImg,
  russia: europeImg,
  belgium: europeImg,
  georgia: georgiaHeroImg,
  monaco: monacoHeroImg,
  croatia: europeImg,
  latvia: europeImg,
  luxembourg: europeImg,
  greece: greeceHeroImg,
  turkiye: turkeyHeroImg,
};

const leedsIcon = '/universities/leeds-icon.png';
const southamptonLogo = '/universities/southampton-logo.png';
const sheffieldLogo = '/universities/sheffield-logo.png';
const durhamLogo = '/universities/durham-logo.png';
const nottinghamLogo = '/universities/nottingham-logo.png';
const queenMaryLogo = '/universities/queen-mary-logo.png';
const bathLogo = '/universities/bath-logo.png';
const ubcLogo = '/universities/ubc-logo.png';
const albertaLogo = '/universities/alberta-logo.png';
const waterlooLogo = '/universities/waterloo-logo.png';
const queensLogo = '/universities/queens-logo.png';
const calgaryLogo = '/universities/calgary-logo.png';
const ottawaLogo = '/universities/ottawa-logo.png';
const dalhousieLogo = '/universities/dalhousie-logo.png';
const yorkLogo = '/universities/york-logo.png';
const victoriaKaplanLogo = '/universities/victoria-kaplan-logo.png';
const guelphLogo = '/universities/guelph-logo.png';
const unswLogo = '/universities/unsw-logo.png';
const monashLogo = '/universities/monash-logo.png';
const uqLogo = '/universities/uq-logo.png';
const uwaLogo = '/universities/uwa-logo.png';
const adelaideLogo = '/universities/adelaide-logo.png';
const utsLogo = '/universities/uts-logo.png';
const rmitLogo = '/universities/rmit-logo.png';
const macquarieLogo = '/universities/macquarie-logo.png';
const wollongongLogo = '/universities/wollongong-logo.png';
const newcastleLogo = '/universities/newcastle-logo.png';
const aucklandLogo = '/universities/auckland-logo.png';
const otagoLogo = '/universities/otago-logo.png';
const waikatoLogo = '/universities/waikato-logo.png';
const masseyLogo = '/universities/massey-logo.png';
const victoriaWellingtonLogo = '/universities/victoria-wellington-logo.png';
const canterburyLogo = '/universities/canterbury-logo.png';
const lincolnLogo = '/universities/lincoln-logo.png';
const autLogo = '/universities/aut-logo.png';
const unitecLogo = '/universities/unitec-logo.png';
const otagoPolytechnicLogo = '/universities/otago-polytechnic-logo.png';
const nusLogo = '/universities/nus-logo.png';
const ntuLogo = '/universities/ntu-logo.png';
const universityOfMalayaLogo = '/universities/university-of-malaya-logo.png';
const universityOfTokyoLogo = '/universities/university-of-tokyo-logo.png';
const khalifaUniversityLogo = '/universities/khalifa-university-logo.png';
const monashMalaysiaLogo = '/universities/monash-malaysia-logo.png';

/** Order matches the "Best Universities in Canada" grid; full list remains in destination data elsewhere. */
const CANADA_BEST_UNIVERSITIES_TOP_NAMES = [
  'The University of British Columbia, Okanagan',
  'University of Alberta',
  'University of Waterloo',
  "Queen's University",
  'University of Calgary Continuing Education',
  'University of Ottawa',
  'Dalhousie University',
  'York University, School of Continuing Education',
  'University of Victoria in Partnership with Kaplan',
  'University of Guelph, Guelph and Ridgetown',
] as const;

export default function Destination() {
  const { country } = useParams<{ country: string }>();
  const destination = destinations.find((d) => d.slug === country);
  const isEuropeCountryDetail = europeCountries.some((europeCountry) => europeCountry.detailSlug === country);
  const isAsiaCountryDetail = ASIA_COUNTRY_DETAIL_SLUGS.has(destination?.slug ?? '');
  const isCompactTopUniversitiesLayout =
    isEuropeCountryDetail ||
    isAsiaCountryDetail ||
    destination?.slug === 'new-zealand' ||
    destination?.slug === 'usa' ||
    destination?.slug === 'uk' ||
    destination?.slug === 'canada' ||
    destination?.slug === 'australia';
  const [selectedEuropeCountry, setSelectedEuropeCountry] = useState('');
  const [selectedAsiaCountry, setSelectedAsiaCountry] = useState('');
  useScrollReveal();

  if (!destination) return <NotFound />;

  /** UK, Australia, New Zealand, Germany, France, Finland, Spain, Italy, Switzerland, Malta: first 10 in data = hero grid. Canada uses a fixed list of 10. */
  const universitiesForTopSection =
    destination.slug === 'canada'
      ? (CANADA_BEST_UNIVERSITIES_TOP_NAMES.map((name) =>
          destination.universities.find((u) => u.name === name)
        ).filter((u) => u != null) as typeof destination.universities)
      : destination.slug === 'uk' ||
          destination.slug === 'australia' ||
          destination.slug === 'new-zealand' ||
          destination.slug === 'germany' ||
          destination.slug === 'france' ||
          destination.slug === 'finland' ||
          destination.slug === 'spain' ||
          destination.slug === 'italy' ||
          destination.slug === 'switzerland' ||
          destination.slug === 'malta'
        ? destination.universities.slice(0, 10)
        : destination.universities;

  const getEuropeCountryId = (name: string) =>
    `europe-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const handleEuropeSearch = () => {
    if (!selectedEuropeCountry) return;
    const scrollToCountry = () => {
      const countryElement = document.getElementById(getEuropeCountryId(selectedEuropeCountry));
      if (!countryElement) return;
      const offset = 120;
      const elementTop = countryElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementTop - offset, behavior: 'smooth' });
    };

    scrollToCountry();
    window.setTimeout(scrollToCountry, 100);
    if (!document.getElementById(getEuropeCountryId(selectedEuropeCountry))) {
      const section = document.getElementById('europe-countries');
      if (section) {
        const offset = 120;
        const sectionTop = section.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: sectionTop - offset, behavior: 'smooth' });
      }
    }
  };

  const getAsiaCountryId = (name: string) =>
    `asia-country-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  const handleAsiaSearch = () => {
    if (!selectedAsiaCountry) return;
    const countryElement = document.getElementById(getAsiaCountryId(selectedAsiaCountry));
    if (countryElement) {
      const offset = 145;
      const elementTop = countryElement.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({ top: elementTop - offset, behavior: 'smooth' });
    }
  };

  const getUniversityLogoLabel = (name: string) => {
    const labels: Record<string, string> = {
      'University of Connecticut': 'UCONN',
      'Manipal Academy of Higher Education & American University of Antigua': 'MAHE',
      'Johns Hopkins University': 'JHU',
      'Arizona State University': 'ASU',
      'University of Massachusetts Amherst': 'UMASS',
      'Chitkara University & Arizona State University': 'CH-ASU',
      'University of California, Riverside': 'UCR',
      'Virginia Tech Language and Culture Institute': 'VT',
      'The University of Tennessee': 'UT',
      'University of South Florida': 'USF',
      'University of Bristol': 'BRISTOL',
      'University of Birmingham': 'BIRMINGHAM',
      'University of Birmingham Dubai': 'BIRMINGHAM',
      'University of Birmingham, Dubai Campus': 'BIRMINGHAM',
      'University of Glasgow': 'GLASGOW',
    };

    return labels[name] || name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  };

  const getUniversityLogoImage = (name: string) => {
    const logos: Record<string, string> = {
      'University of Connecticut': uconnLogo,
      'Manipal Academy of Higher Education & American University of Antigua': maheAuaLogo,
      'Johns Hopkins University': johnsHopkinsLogo,
      'Arizona State University': arizonaStateLogo,
      'University of Massachusetts Amherst': umassAmherstLogo,
      'Chitkara University & Arizona State University': chitkaraAsuLogo,
      'University of California, Riverside': ucrLogo,
      'Virginia Tech Language and Culture Institute': virginiaTechLogo,
      'The University of Tennessee': tennesseeLogo,
      'University of South Florida': usfLogo,
      'University of Bristol': bristolLogo,
      'University of Birmingham': birminghamLogo,
      'University of Birmingham Dubai': birminghamLogo,
      'University of Birmingham, Dubai Campus': birminghamLogo,
      'University of Glasgow': glasgowLogo,
      'University of Leeds': leedsIcon,
      'University of Southampton': southamptonLogo,
      'The University of Sheffield': sheffieldLogo,
      'Durham University': durhamLogo,
      'University of Nottingham': nottinghamLogo,
      'Queen Mary University of London': queenMaryLogo,
      'Queen Mary University of London, Paris': queenMaryLogo,
      'University of Bath': bathLogo,
      'The University of British Columbia': ubcLogo,
      'The University of British Columbia, Okanagan': ubcLogo,
      'University of Alberta': albertaLogo,
      'University of Waterloo': waterlooLogo,
      "Queen's University": queensLogo,
      'University of Calgary Continuing Education': calgaryLogo,
      'University of Ottawa': ottawaLogo,
      'Dalhousie University': dalhousieLogo,
      'York University, School of Continuing Education': yorkLogo,
      'University of Victoria in Partnership with Kaplan': victoriaKaplanLogo,
      'University of Guelph, Guelph and Ridgetown': guelphLogo,
      'The University of New South Wales': unswLogo,
      'Monash University': monashLogo,
      'The University of Queensland': uqLogo,
      'University of Western Australia': uwaLogo,
      'Adelaide University': adelaideLogo,
      'University of Technology Sydney': utsLogo,
      'RMIT University': rmitLogo,
      'RMIT University Vietnam': rmitVietnamLogo,
      'RMIT University, Vietnam Campus': rmitVietnamLogo,
      'British University Vietnam, Hung Yen': buvVietnamLogo,
      'Keiser University Vietnam, Hanoi': keiserVietnamLogo,
      'University of Nottingham Ningbo China': nottinghamNingboLogo,
      'Skema Business School': skemaBusinessSchoolLogo,
      'Skema Business School, Paris': skemaBusinessSchoolLogo,
      'SKEMA Business School, Dubai Campus': skemaBusinessSchoolLogo,
      'City University of Macau': cityUniversityOfMacauLogo,
      'United International College, Zhuhai (Only UG)': unitedInternationalCollegeLogo,
      'University of Mauritius': universityOfMauritiusLogo,
      'Middlesex University Mauritius': middlesexMauritiusLogo,
      'Middlesex University, Mauritius Campus': middlesexMauritiusLogo,
      'University of Central Lancashire (UCLan) Mauritius': uclanMauritiusLogo,
      'African Leadership University': africanLeadershipUniversityLogo,
      'Woosong University, Daejeon': woosongUniversityLogo,
      'Kyungdong University, Goseong': kyungdongUniversityLogo,
      'Catholic Kwandong University': catholicKwandongUniversityLogo,
      'Korean Bible University': koreanBibleUniversityLogo,
      'Kangwon National University': kangwonNationalUniversityLogo,
      'Hanil University, Wanju': hanilUniversityLogo,
      'aSSIST University, Seoul': assistUniversityLogo,
      'Kimpo University, Gimpo': kimpoUniversityLogo,
      'Jangan University, Gyeonggi': janganUniversityLogo,
      'Le Cordon Bleu-Sookmyung Academy, Seoul': leCordonBleuSookmyungLogo,
      'Emlyon Business School': emlyonBusinessSchoolLogo,
      'NEOMA Business School, Rouen': neomaBusinessSchoolLogo,
      'Excelia Group, La Rochelle': exceliaGroupLogo,
      'Paris School of Business, Paris': parisSchoolOfBusinessLogo,
      'EM Strasbourg Business School': emStrasbourgBusinessSchoolLogo,
      'Rennes School of Business, Rennes': rennesSchoolOfBusinessLogo,
      'Montpellier Business School, Montpellier': montpellierBusinessSchoolLogo,
      'ICN Business School, Nancy and Paris Campus': icnBusinessSchoolLogo,
      'ESSCA School of Management, Angers': esscaSchoolOfManagementLogo,
      'ESSCA School of Management, Budapest': esscaSchoolOfManagementLogo,
      'ESSCA School of Management, Malaga': esscaSchoolOfManagementLogo,
      'Macquarie University': macquarieLogo,
      'University of Wollongong': wollongongLogo,
      'The University of Newcastle': newcastleLogo,
      'Monash University, Melbourne (CRICOS Code 00008C)': monashLogo,
      'The University of Queensland, Brisbane (CRICOS Code 00025B)': uqLogo,
      'University of Western Australia, Perth (CRICOS Code 00126G)': uwaLogo,
      'Adelaide University, Adelaide (CRICOS Code 04249J)': adelaideLogo,
      'University of Technology Sydney, Sydney (CRICOS Code 00099F)': utsLogo,
      'RMIT University, Melbourne (CRICOS Code 00122A)': rmitLogo,
      'Macquarie University, Sydney (CRICOS Code 00002J)': macquarieLogo,
      'University of Wollongong, Wollongong (CRICOS Code 00102E)': wollongongLogo,
      'The University of Newcastle, Newcastle (CRICOS Code 00109J)': newcastleLogo,
      'University of Auckland': aucklandLogo,
      'University of Otago': otagoLogo,
      'University of Waikato': waikatoLogo,
      'Massey University': masseyLogo,
      'Victoria University of Wellington': victoriaWellingtonLogo,
      'University of Canterbury': canterburyLogo,
      'Lincoln University': lincolnLogo,
      'Auckland University of Technology': autLogo,
      'Unitec Institute of Technology': unitecLogo,
      'Otago Polytechnic': otagoPolytechnicLogo,
      'University of Auckland, Auckland': aucklandLogo,
      'University of Otago, Dunedin': otagoLogo,
      'University of Waikato, Hamilton': waikatoLogo,
      'Massey University, Palmerston North': masseyLogo,
      'Victoria University of Wellington, Wellington': victoriaWellingtonLogo,
      'University of Canterbury, Christchurch': canterburyLogo,
      'Lincoln University, Lincoln': lincolnLogo,
      'Auckland University of Technology, Auckland': autLogo,
      'Unitec Institute of Technology, Auckland': unitecLogo,
      'Otago Polytechnic, Dunedin & Auckland': otagoPolytechnicLogo,
      'National University of Singapore (Singapore)': nusLogo,
      'National University of Singapore (NUS)': nusLogo,
      'National University of Singapore (SCALE and ISS)': nusLogo,
      'Nanyang Technological University (Singapore)': ntuLogo,
      'Nanyang Technological University (NTU)': ntuLogo,
      'University of Malaya (Malaysia)': universityOfMalayaLogo,
      'University of Tokyo (Japan)': universityOfTokyoLogo,
      'International College of Liberal Arts, Kofu': iclaKofuLogo,
      'Tokyo International University, Kawagoe': tokyoInternationalUniversityLogo,
      'University of Idaho (BS in Electrical Engineering Only)': universityOfIdahoLogo,
      'Kudan Institute of Japanese language & Culture, Tokyo': kudanInstituteTokyoLogo,
      'Khalifa University (UAE)': khalifaUniversityLogo,
      'Khalifa University': khalifaUniversityLogo,
      'Monash University Malaysia (Malaysia)': monashMalaysiaLogo,
      'Constructor University': constructorUniversityLogo,
      'Steinbeis University, Berlin (Only PG)': steinbeisUniversityBerlinLogo,
      'HHL Leipzig Graduate School of Management': hhlLeipzigLogo,
      'SRH University, Berlin, Hamburg, Leipzig, Dresden, Munich and Heidelberg Campuses': srhUniversityGermanyLogo,
      'SRH Fernhochschule - The Distance Learning University, Riedlingen': srhFernhochschuleRiedlingenLogo,
      'Northern Institute of Technology Management (NIT), Hamburg': nitHamburgLogo,
      'Hamburg University of Technology (TUHH), Hamburg': tuhhHamburgLogo,
      'FOM Hochschule - University of Applied Sciences for Economics and Management, Essen': fomHochschuleEssenLogo,
      'EBS University, Wiesbaden': ebsUniversityWiesbadenLogo,
      'International School of Management, Dortmund': ismDortmundLogo,
      'Erasmus University Rotterdam, Rotterdam': erasmusUniversityRotterdamLogo,
      'University of Twente, Enschede': universityOfTwenteEnschedeLogo,
      'Radboud University, Nijmegen': radboudUniversityNijmegenLogo,
      'Wittenborg University of Applied Sciences, Amsterdam and Apeldoorn Campus': wittenborgUniversityAppliedSciencesLogo,
      'Webster University, Leiden Campus': websterUniversityLeidenLogo,
      'Tio Business School, Utrecht': tioBusinessSchoolUtrechtLogo,
      'The Hague University of Applied Sciences (UG Pathway), Hague': theHagueUniversityHagueLogo,
      'University of Applied Sciences Europe, Amsterdam': universityAppliedSciencesEuropeAmsterdamLogo,
      'SRH Haarlem University of Applied Sciences, Haarlem Campus': srhHaarlemUniversityLogo,
      'Linnaeus University, Kalmar and Växjö': linnaeusUniversityLogo,
      'University of Skövde, Skovde': universityOfSkovdeLogo,
      'Halmstad University, Halmstad': halmstadUniversityLogo,
      'University West, Trollhättan': universityWestLogo,
      'Jönköping University, Jönköping': jonkopingUniversityLogo,
      'Dalarna University, Falun': dalarnaUniversityLogo,
      'Kristianstad University, Kristianstad': kristianstadUniversityLogo,
      'Karlstad University, Karlstad': karlstadUniversityLogo,
      'Hyper Island University, Stockholm': hyperIslandUniversityLogo,
      'Modul University, Vienna': modulUniversityLogo,
      'International Business School (IBS), Vienna (Except students from Punjab, Haryana & Kerala)': ibsViennaLogo,
      'Webster Vienna Private University, Vienna': websterViennaPrivateUniversityLogo,
      'University of Sustainability - Charlotte Fresenius Private University': universityOfSustainabilityCharlotteFreseniusLogo,
      'University of Southern Denmark, Odense and Sonderborg Campus': universityOfSouthernDenmarkLogo,
      'International Business Academy, Kolding': internationalBusinessAcademyKoldingLogo,
      'VIA University College, Horsens and Herning Campus': viaUniversityCollegeLogo,
      'Aalto University, Espoo': aaltoUniversityLogo,
      'University of Turku, Turku': universityOfTurkuLogo,
      'LUT University, Lappeenranta': lutUniversityLogo,
      'Tampere University, Tampere': tampereUniversityLogo,
      'University of Jyväskylä, Jyväskylä': universityOfJyvaskylaLogo,
      'Tampere University of Applied Sciences (TAMK), Tampere': tampereUniversityOfAppliedSciencesTamkLogo,
      'Kajaani University of Applied Sciences (KAMK), Kajaani': kajaaniUniversityOfAppliedSciencesKamkLogo,
      'Turku University of Applied Sciences, Turku': turkuUniversityOfAppliedSciencesLogo,
      'University of Eastern Finland, Kuopio': universityOfEasternFinlandLogo,
      'LAB University of Applied Sciences, Lahti': labUniversityOfAppliedSciencesLogo,
      'University of Zurich, Zürich (Only PG)': universityOfZurichZurichOnlyPgLogo,
      'GLION Institute of Higher Education, Montreux': glionInstituteOfHigherEducationMontreuxLogo,
      'EU Business School, Montreux and Geneva': euBusinessSchoolMontreuxGenevaLogo,
      'Business & Hotel Management School (BHMS), Lucerne': businessHotelManagementSchoolBhmsLucerneLogo,
      'Swiss Hotel Management School (SHMS), Montreux and Leysin': swissHotelManagementSchoolShmsMontreuxLeysinLogo,
      'Geneva Business School, Geneva': genevaBusinessSchoolGenevaLogo,
      'Webster University Geneva, Geneva': websterUniversityGenevaGenevaLogo,
      'Swiss School of Business and Management (SSBM), Geneva': swissSchoolOfBusinessAndManagementSsbmGenevaLogo,
      'International Management Institute (IMI), Kastanienbaum, Luzern': internationalManagementInstituteImiKastanienbaumLuzernLogo,
      'Cesar Ritz, Montreux': cesarRitzMontreuxLogo,
      'University of Nicosia, Nicosia': universityOfNicosiaNicosiaLogo,
      'University of Limassol, Nicosia': universityOfLimassolNicosiaLogo,
      'University of Central Lancashire (UCLAN), Pyla': universityOfCentralLancashireUclanPylaLogo,
      'Frederick University, Nicosia': frederickUniversityNicosiaLogo,
      'Neapolis University Pafos, Pafos': neapolisUniversityPafosPafosLogo,
      'Queen Mary University of London, Malta Campus': queenMaryUniversityOfLondonMaltaCampusLogo,
      'Idea Academy, Malta (Except Students from Punjab, Haryana & Kerala)': ideaAcademyMaltaLogo,
      'Ascencia Business School Malta': ascenciaBusinessSchoolMaltaLogo,
      'London School of Commerce, Malta Campus': londonSchoolOfCommerceMaltaCampusLogo,
      'Global College Malta (Except students from Punjab)': globalCollegeMaltaLogo,
      "Saint Martin's Institute of Higher Education": saintMartinsInstituteOfHigherEducationLogo,
      'Global Business School - GBS Malta Campus': globalBusinessSchoolGbsMaltaCampusLogo,
      'Learnkey Training Institute': learnkeyTrainingInstituteLogo,
      'Yhank Institute, Malta': yhankInstituteMaltaLogo,
      'European Business School, Malta': europeanBusinessSchoolMaltaLogo,
      'Batumi Medical University': batumiMedicalUniversityLogo,
      'Caucasus University (Except students from Kerala)': caucasusUniversityExceptStudentsFromKeralaLogo,
      'Tbilisi Medical Academy': tbilisiMedicalAcademyLogo,
      'International Black Sea University': internationalBlackSeaUniversityLogo,
      'David Tvildiani Medical University, Tbilisi (Except Students from Gujarat)': davidTvildianiMedicalUniversityTbilisiExceptStudentsFromGujaratLogo,
      'Grigol Robakidze University': grigolRobakidzeUniversityLogo,
      'Georgian National University': georgianNationalUniversityLogo,
      'Alte University': alteUniversityLogo,
      'Webster University': websterUniversityLogo,
      'International University of Monaco': internationalUniversityOfMonacoMonacoLogo,
      'International University of Monaco, Monaco': internationalUniversityOfMonacoMonacoLogo,
      'Webster University Athens': websterUniversityAthensLogo,
      'The American College of Greece': theAmericanCollegeOfGreeceLogo,
      'Istinye University': istinyeUniversityLogo,
      'Bahcesehir University': bahcesehirUniversityLogo,
    };

    return logos[name];
  };

  const costInsightsConfig: Record<string, {
    title: string;
    currencyLabel: string;
    rows: { type: string; value: string }[];
    total: string;
    imageLeft: string;
    imageRight: string;
    imageLeftAlt: string;
    imageRightAlt: string;
    insights: string;
  }> = {
    china: {
      title: 'Cost of Studying in China',
      currencyLabel: 'Annual Expenses in RMB',
      rows: [
        { type: 'Annual tuition fees (indicative)', value: '130000' },
        { type: 'Annual living expenses (indicative)', value: '60000' },
        { type: 'Airfare (indicative)', value: '1355' },
        { type: 'Visa fees', value: '1095' },
      ],
      total: '192450',
      imageLeft: chinaCityImg,
      imageRight: chinaCityImg2,
      imageLeftAlt: 'China city skyline',
      imageRightAlt: 'China skyline at night',
      insights:
        'China is the second largest economy in the world. It has been involved with the world’s top 500 companies in business, creating job opportunities for everyone. The economy is driven majorly by industrial production and manufacturing exports. The country known as a hub for leading multinational companies such as - Foxconn, Volkswagen Group, Apple Inc., Siemens AG, Nestle, Intel Corporation, Microsoft, IBM, Dell Technologies, BMW Group, Samsung, etc. which further boosts employment opportunities across various industries.',
    },
    'south-korea': {
      title: 'Cost of Studying in South Korea',
      currencyLabel: 'Annual Expenses in $',
      rows: [
        { type: 'Tuition fee for 1 year', value: '11500' },
        { type: 'Living and Accommodation', value: '9000' },
        { type: 'Air fare', value: '600' },
        { type: 'Visa Fees', value: '90' },
      ],
      total: '21000',
      imageLeft: southKoreaImg,
      imageRight: southKoreaFlagImg,
      imageLeftAlt: 'South Korea skyline',
      imageRightAlt: 'South Korea flag',
      insights:
        'South Korea has one of the strongest economies in Eastern Asia. Most of its wealth comes from manufacturing and service industries, such as banking. It exports ships, cars, computers, and other electronic items. South Korea is one of the top OECD countries and has proved to be a world leader in many fields, including education, technology, and sustainability.',
    },
    indonesia: {
      title: 'Cost of Studying in Indonesia',
      currencyLabel: 'Annual Expenses in IDR',
      rows: [
        { type: 'Annual tuition fees (Indicative)', value: '95000000' },
        { type: 'Annual living expenses (Indicative)', value: '50000000' },
        { type: 'Airfare (Indicative)', value: '9000000' },
        { type: 'Visa Fees', value: '3000000' },
        { type: 'Application Fees', value: '2500000' },
      ],
      total: '159500000',
      imageLeft: indonesiaImg,
      imageRight: singaporeImg,
      imageLeftAlt: 'Indonesia destination view',
      imageRightAlt: 'Urban Southeast Asia skyline',
      insights:
        'Indonesia offers opportunities in tourism, trade, logistics, digital startups, and natural-resource-linked sectors. Its growing economy and regional connectivity create pathways for internships and applied industry learning.',
    },
    vietnam: {
      title: 'Cost of Studying in Vietnam',
      currencyLabel: 'Annual Expenses in VND',
      rows: [
        { type: 'Tuition fees (indicative)', value: '354698164' },
        { type: 'Living expenses (indicative)', value: '58500563' },
        { type: 'Airfare (indicative)', value: '3894910' },
        { type: 'Visa fees', value: '3557419' },
      ],
      total: '420651056',
      imageLeft: vietnamScenicImg,
      imageRight: vietnamTempleImg,
      imageLeftAlt: 'Vietnam bay scenic view',
      imageRightAlt: 'Vietnam temple architecture',
      insights:
        'Vietnam is one of the rapidly growing economies in the world and also has been one of the best surviving countries in the world during Covid-19 pandemic. The economy of the country is primarily driven by energy, processing, mining, metallurgical and chemical industries, and the electronics industry creating numerous job opportunities. The services market is developing and contributes 30% towards the country\'s GDP. Additionally, there are also ample job opportunities available in the field of IT, consulting, insurance, business, manufacturing and healthcare sectors',
    },
    mauritius: {
      title: 'Cost of Studying in Mauritius',
      currencyLabel: 'Annual Expenses in MUR',
      rows: [
        { type: 'Annual tuition fees (indicative)', value: '425413' },
        { type: 'Annual living expenses (indicative)', value: '360000' },
        { type: 'Airfare (indicative)', value: '20222' },
      ],
      total: '805635',
      imageLeft: mauritiusTempleImg,
      imageRight: mauritiusCityNightImg,
      imageLeftAlt: 'Mauritius temple landmark',
      imageRightAlt: 'Mauritius city waterfront at night',
      insights:
        'Economy of Mauritius is driven by its service sector contributing 65.8% to the GDP. Acting as the key pillar of the economy, the financial services sector contributes 13.1% to the GDP. Apart from this, tourism industry is also one of the major economic drivers, opening career opportunities in hospitality, travel, event and hotel management. According to the country\'s Ministry of Information Technology, Communication and Innovation, the ICT and BPO sector is becoming the third pillar of the economy creating job opportunities in software development, tech and customer service',
    },
    'sri-lanka': {
      title: 'Cost of Studying in Sri Lanka',
      currencyLabel: 'Annual Expenses in LKR',
      rows: [
        { type: 'Annual tuition fees (Indicative)', value: '1200000' },
        { type: 'Annual living expenses (Indicative)', value: '850000' },
        { type: 'Airfare (Indicative)', value: '120000' },
        { type: 'Visa Fees', value: '30000' },
        { type: 'Application Fees', value: '50000' },
      ],
      total: '2250000',
      imageLeft: sriLankaImg,
      imageRight: malaysiaImg,
      imageLeftAlt: 'Sri Lanka destination view',
      imageRightAlt: 'Regional student destination',
      insights:
        'Sri Lanka continues to expand opportunities in education services, healthcare, tourism, and business support sectors. International students can benefit from affordable study pathways and proximity to major South Asian markets.',
    },
    'saudi-arabia': {
      title: 'Cost of Studying in Saudi Arabia',
      currencyLabel: 'Annual Expenses in SAR',
      rows: [
        { type: 'Annual tuition fees (Indicative)', value: '42000' },
        { type: 'Annual living expenses (Indicative)', value: '28000' },
        { type: 'Airfare (Indicative)', value: '2500' },
        { type: 'Visa Fees', value: '900' },
        { type: 'Application Fees', value: '1500' },
      ],
      total: '74900',
      imageLeft: saudiArabiaImg,
      imageRight: dubaiImg,
      imageLeftAlt: 'Saudi Arabia city view',
      imageRightAlt: 'Middle East urban destination',
      insights:
        'Saudi Arabia is investing heavily in education, technology, energy transition, infrastructure, and tourism under Vision 2030. Students can access emerging opportunities across engineering, IT, finance, and business services.',
    },
    kazakhstan: {
      title: 'Cost of Studying in Kazakhstan',
      currencyLabel: 'Annual Expenses in KZT',
      rows: [
        { type: 'Annual tuition fees (Indicative)', value: '1800000' },
        { type: 'Annual living expenses (Indicative)', value: '1300000' },
        { type: 'Airfare (Indicative)', value: '250000' },
        { type: 'Visa Fees', value: '45000' },
        { type: 'Application Fees', value: '75000' },
      ],
      total: '3470000',
      imageLeft: kazakhstanImg,
      imageRight: europeImg,
      imageLeftAlt: 'Kazakhstan city view',
      imageRightAlt: 'International campus destination',
      insights:
        'Kazakhstan provides strong pathways in medicine, engineering, business, and technical education with cost-effective study options. Its developing industries and international university links support practical career growth.',
    },
    thailand: {
      title: 'Cost of Studying in Thailand',
      currencyLabel: 'Annual Expenses in THB',
      rows: [
        { type: 'Annual tuition fees (Indicative)', value: '180000' },
        { type: 'Annual living expenses (Indicative)', value: '150000' },
        { type: 'Airfare (Indicative)', value: '12000' },
        { type: 'Visa Fees', value: '5000' },
        { type: 'Application Fees', value: '8000' },
      ],
      total: '355000',
      imageLeft: thailandImg,
      imageRight: singaporeImg,
      imageLeftAlt: 'Thailand destination view',
      imageRightAlt: 'Southeast Asia skyline',
      insights:
        'Thailand combines affordable education with opportunities in hospitality, healthcare, business, logistics, and digital services. Its regional connectivity and internship ecosystem help students build practical international exposure.',
    },
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero */}
        {destination.slug === 'europe' ? (
          <section className="relative overflow-hidden bg-hero-gradient pt-20 pb-28 md:pt-24 md:pb-32">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[140%] rounded-[50%] bg-background" />
              <Globe className="absolute top-20 right-[20%] h-64 w-64 text-white/10" />
            </div>
            <div className="container-custom relative z-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="text-white">
                  <p className="text-sm text-white/80 mb-4">
                    Home <span className="mx-2">•</span> Study Destinations
                  </p>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Study in Europe</h1>
                  <p className="text-white/85 text-lg mb-8 max-w-xl">
                    Discover everything you need to know as a citizen from in or outside Europe to plan and complete studies on the continent.
                  </p>
                  <Button variant="gold" size="lg" asChild>
                    <Link to="/book-counseling">Get Free Expert Assistance</Link>
                  </Button>
                </div>
                <div className="relative hidden md:flex items-center justify-center min-h-[260px]">
                  <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/30" />
                  <div className="absolute h-52 w-52 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
                  <div className="absolute left-16 top-8 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/de.svg"
                      alt="Germany flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute right-10 top-14 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/se.svg"
                      alt="Sweden flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-10 right-16 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/fr.svg"
                      alt="France flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <Plane className="absolute bottom-8 left-20 h-5 w-5 text-white/80 rotate-[-20deg]" />
                </div>
              </div>

              <div className="relative z-20 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md shadow-xl p-5 md:p-6">
                <h3 className="text-2xl font-serif font-bold text-white text-center mb-5">Search your Study Destination</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={selectedEuropeCountry}
                    onChange={(e) => setSelectedEuropeCountry(e.target.value)}
                    aria-label="Select Europe Country"
                    className="h-12 rounded-md border border-white/30 bg-white px-3 text-foreground w-full focus:outline-none focus:ring-2 focus:ring-white/40"
                  >
                    <option value="" className="bg-white text-foreground">Select Country</option>
                    {europeCountries.map((europeCountry) => (
                      <option key={europeCountry.name} value={europeCountry.name} className="bg-white text-foreground">
                        {europeCountry.name}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    onClick={handleEuropeSearch}
                    className="h-12 px-8 bg-white text-primary hover:bg-white/90"
                    disabled={!selectedEuropeCountry}
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : destination.slug === 'asia' ? (
          <section className="relative overflow-hidden bg-hero-gradient pt-20 pb-28 md:pt-24 md:pb-32">
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 h-48 w-[140%] rounded-[50%] bg-background" />
              <Globe className="absolute top-20 right-[20%] h-64 w-64 text-white/10" />
            </div>
            <div className="container-custom relative z-10">
              <div className="grid md:grid-cols-2 gap-10 items-center">
                <div className="text-white">
                  <p className="text-sm text-white/80 mb-4">
                    Home <span className="mx-2">•</span> Study Destinations
                  </p>
                  <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Study in Asia</h1>
                  <p className="text-white/85 text-lg mb-8 max-w-xl">
                    Learn about study abroad in Asia. Asian universities combine rich traditions with high-tech facilities and unique research opportunities.
                  </p>
                  <Button variant="gold" size="lg" asChild>
                    <Link to="/book-counseling">Get Free Expert Assistance</Link>
                  </Button>
                </div>
                <div className="relative hidden min-h-[260px] items-center justify-center md:flex">
                  <div className="absolute h-64 w-64 rounded-full border border-dashed border-white/30" />
                  <div className="absolute h-52 w-52 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm" />
                  <div className="absolute left-16 top-8 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/sg.svg"
                      alt="Singapore flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute right-10 top-14 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/ae.svg"
                      alt="UAE flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute bottom-10 right-16 h-14 w-14 overflow-hidden rounded-full bg-white p-1.5 shadow-md">
                    <img
                      src="https://flagcdn.com/my.svg"
                      alt="Malaysia flag"
                      className="h-full w-full rounded-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <Plane className="absolute bottom-8 left-20 h-5 w-5 text-white/80 rotate-[-20deg]" />
                </div>
              </div>

              <div className="relative z-20 mt-14 max-w-3xl mx-auto rounded-2xl border border-white/25 bg-white/10 backdrop-blur-md shadow-xl p-5 md:p-6">
                <h3 className="text-2xl font-serif font-bold text-white text-center mb-5">Search your Study Destination</h3>
                <div className="flex flex-col sm:flex-row gap-3">
                  <select
                    value={selectedAsiaCountry}
                    onChange={(e) => setSelectedAsiaCountry(e.target.value)}
                    aria-label="Select Asia Country"
                    className="h-12 rounded-md border border-white/30 bg-white px-3 text-foreground w-full focus:outline-none focus:ring-2 focus:ring-white/40"
                  >
                    <option value="" className="bg-white text-foreground">Select Country</option>
                    {asiaCountries.map((asiaCountry) => (
                      <option key={asiaCountry.name} value={asiaCountry.name} className="bg-white text-foreground">
                        {asiaCountry.name}
                      </option>
                    ))}
                  </select>
                  <Button
                    type="button"
                    onClick={handleAsiaSearch}
                    className="h-12 px-8 bg-white text-primary hover:bg-white/90"
                    disabled={!selectedAsiaCountry}
                  >
                    Search
                  </Button>
                </div>
              </div>
            </div>
          </section>
        ) : destination.slug === 'dubai' ? (
          <UAEHeroSection description={destination.description} />
        ) : (
          <section className="relative overflow-hidden py-24 md:py-32">
            <div className="absolute inset-0">
              <img
                src={countryImages[destination.slug]}
                alt={destination.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-primary/75" />
            </div>
            <div className="container-custom relative z-10 text-center">
              <span className="text-6xl md:text-8xl mb-6 block">{destination.flag}</span>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
                Study in {destination.slug === 'dubai' ? 'Dubai' : destination.name}
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-medium mb-8">
                {destination.heroTagline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="gold" size="lg" asChild>
                  <Link to="/apply">Apply Now <ChevronRight className="h-5 w-5" /></Link>
                </Button>
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                  <Link to="/book-counseling">Free Counseling</Link>
                </Button>
              </div>
            </div>
          </section>
        )}

        {/* Europe-specific section */}
        {destination.slug === 'europe' && (
          <EuropeCountries />
        )}

        {/* Asia-specific sections */}
        {destination.slug === 'asia' && (
          <AsiaCountries />
        )}

        {/* Japan: brochure-style Why Study + Quick facts */}
        {destination.slug === 'japan' && <JapanStudyOverview />}

        {destination.slug === 'vietnam' && <VietnamStudyOverview />}

        {destination.slug === 'mauritius' && <MauritiusStudyOverview />}

        {destination.slug === 'dubai' && (
          <>
            <UAEStudyOverview />
            <UAESharjahSection />
            <UAEAbuDhabiSection />
            <UAERasAlKhaimahSection />
            <UAEAjmanSection />
          </>
        )}

        {/* About the Country */}
        {destination.slug !== 'japan' && destination.slug !== 'vietnam' && destination.slug !== 'mauritius' && destination.slug !== 'dubai' && (
          <section className="section-padding bg-background">
            <div className="container-custom scroll-reveal">
              <div className="max-w-4xl mx-auto text-center mb-16">
                <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                  About the Destination
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-6">
                  Why Study in {destination.name}?
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {destination.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {destination.whyStudy.map((reason, index) => (
                  <div key={index} className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border card-hover">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                      <Star className="h-5 w-5 text-accent" />
                    </div>
                    <p className="text-foreground font-medium">{reason}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quick Facts */}
        {destination.slug !== 'mauritius' && (
          <section className="section-padding bg-secondary/50">
            <div className="container-custom scroll-reveal">
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground text-center mb-12">
                Quick Facts
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                {destination.quickFacts.map((fact, index) => {
                  const icons = [Globe, DollarSign, DollarSign, Clock, Briefcase, Briefcase];
                  const Icon = icons[index] || Globe;
                  return (
                    <div key={index} className="text-center p-6 bg-card rounded-2xl border border-border">
                      <Icon className="h-6 w-6 text-primary mx-auto mb-3" />
                      <p className="text-sm text-muted-foreground mb-1">{fact.label}</p>
                      <p className="font-semibold text-foreground text-sm">{fact.value}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {costInsightsConfig[destination.slug] && (
          <CountryCostInsights
            title={costInsightsConfig[destination.slug].title}
            currencyLabel={costInsightsConfig[destination.slug].currencyLabel}
            rows={costInsightsConfig[destination.slug].rows}
            total={costInsightsConfig[destination.slug].total}
            imageLeft={costInsightsConfig[destination.slug].imageLeft}
            imageRight={costInsightsConfig[destination.slug].imageRight}
            imageLeftAlt={costInsightsConfig[destination.slug].imageLeftAlt}
            imageRightAlt={costInsightsConfig[destination.slug].imageRightAlt}
            insights={costInsightsConfig[destination.slug].insights}
          />
        )}

        {destination.slug === 'japan' && <JapanCostInsights />}

        {destination.slug === 'japan' && <JapanPopularUniversities />}

        {destination.slug === 'japan' && <JapanPopularCourses />}

        {/* Singapore-specific sections */}
        {destination.slug === 'singapore' && (
          <SingaporeCostInsights />
        )}

        {/* Malaysia-specific sections */}
        {destination.slug === 'malaysia' && (
          <MalaysiaCostInsights />
        )}

        {/* Malaysia-specific universities section */}
        {destination.slug === 'malaysia' && (
          <MalaysiaPopularUniversities />
        )}

        {/* Singapore-specific universities section */}
        {destination.slug === 'singapore' && (
          <SingaporePopularUniversities />
        )}

        {/* USA-specific sections */}
        {destination.slug === 'usa' && (
          <>
            <USACostTable />
            <USACareersInsights />
          </>
        )}

        {/* Canada-specific sections */}
        {destination.slug === 'canada' && (
          <CanadaCostInsights />
        )}

        {/* Australia-specific sections */}
        {destination.slug === 'australia' && (
          <AustraliaCostInsights />
        )}

        {/* New Zealand-specific sections */}
        {destination.slug === 'new-zealand' && (
          <NewZealandCostInsights />
        )}

        {/* UK-specific sections */}
        {destination.slug === 'uk' && (
          <UKCostInsights />
        )}

        {/* France-specific sections */}
        {destination.slug === 'france' && (
          <FranceCostInsights />
        )}

        {/* Germany-specific sections */}
        {destination.slug === 'germany' && (
          <GermanyCostInsights />
        )}

        {/* Netherlands-specific sections */}
        {destination.slug === 'netherlands' && (
          <NetherlandsCostInsights />
        )}

        {/* Sweden-specific sections */}
        {destination.slug === 'sweden' && (
          <SwedenCostInsights />
        )}

        {/* Austria-specific sections */}
        {destination.slug === 'austria' && (
          <AustriaCostInsights />
        )}

        {/* Denmark-specific sections */}
        {destination.slug === 'denmark' && (
          <DenmarkCostInsights />
        )}

        {/* Finland-specific sections */}
        {destination.slug === 'finland' && (
          <FinlandCostInsights />
        )}

        {/* Switzerland-specific sections */}
        {destination.slug === 'switzerland' && (
          <SwitzerlandCostInsights />
        )}

        {/* Cyprus-specific sections */}
        {destination.slug === 'cyprus' && (
          <CyprusCostInsights />
        )}

        {/* Malta-specific sections */}
        {destination.slug === 'malta' && (
          <MaltaCostInsights />
        )}

        {/* Georgia-specific sections */}
        {destination.slug === 'georgia' && (
          <GeorgiaCostInsights />
        )}

        {/* Monaco-specific sections */}
        {destination.slug === 'monaco' && (
          <MonacoCostInsights />
        )}

        {/* Greece-specific sections */}
        {destination.slug === 'greece' && (
          <GreeceCostInsights />
        )}

        {/* Turkey-specific sections */}
        {destination.slug === 'turkiye' && (
          <TurkeyCostInsights />
        )}

        {/* Generic sections for remaining Europe country detail pages */}
        {isEuropeCountryDetail &&
          destination.slug !== 'uk' &&
          destination.slug !== 'france' &&
          destination.slug !== 'germany' &&
          destination.slug !== 'netherlands' &&
          destination.slug !== 'sweden' &&
          destination.slug !== 'austria' &&
          destination.slug !== 'denmark' &&
          destination.slug !== 'finland' &&
          destination.slug !== 'switzerland' &&
          destination.slug !== 'cyprus' &&
          destination.slug !== 'malta' &&
          destination.slug !== 'georgia' &&
          destination.slug !== 'monaco' &&
          destination.slug !== 'greece' &&
          destination.slug !== 'turkiye' && (
          <EuropeCountryCostInsights countryName={destination.name} />
        )}

        {/* Singapore-specific: Popular Courses & Important Links */}
        {destination.slug === 'singapore' && (
          <>
            <SingaporeCoursesAndLinks />
            <SingaporeFaqs />
          </>
        )}

        {/* Malaysia-specific: Popular Courses & Important Links */}
        {destination.slug === 'malaysia' && (
          <>
            <MalaysiaCoursesAndLinks />
            <MalaysiaFaqs />
          </>
        )}

        {/* Top Universities */}
        {destination.slug !== 'singapore' &&
          destination.slug !== 'malaysia' &&
          destination.slug !== 'japan' &&
          destination.slug !== 'dubai' && (
          <section
            id="destination-universities"
            className={`scroll-mt-24 bg-background ${
              ASIA_COUNTRY_DETAIL_SLUGS.has(destination.slug) ||
              EUROPE_COUNTRY_DETAIL_SLUGS.has(destination.slug) ||
              destination.slug === 'uk' ||
              destination.slug === 'usa' ||
              destination.slug === 'canada' ||
              destination.slug === 'australia' ||
              destination.slug === 'new-zealand'
                ? 'pt-0 pb-16 md:pb-24'
                : 'section-padding'
            }`}
          >
            <div className="container-custom scroll-reveal">
              <div className="text-center mb-16">
                <span className="inline-block text-accent font-semibold mb-4 tracking-wider uppercase">
                  {destination.slug === 'uk' ? 'TOP UNIVERSITIES' : 'Top Universities'}
                </span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">
                  Best Universities in {destination.slug === 'dubai' ? 'UAE' : destination.name}
                </h2>
              </div>

              <div className={`grid grid-cols-1 md:grid-cols-2 ${isCompactTopUniversitiesLayout ? 'gap-4' : 'gap-8'}`}>
                {universitiesForTopSection.map((uni, index) => (
                  <div
                    key={index}
                    className={`bg-card border border-border rounded-2xl card-hover group flex items-center gap-4 ${
                      isCompactTopUniversitiesLayout ? 'px-5 py-4 min-h-[88px]' : 'p-5 min-h-[108px]'
                    }`}
                  >
                    <div
                      className={`border border-border bg-white flex items-center justify-center shadow-sm flex-shrink-0 ${
                        isCompactTopUniversitiesLayout ? 'h-12 w-14 rounded-md' : 'h-14 w-14 rounded-lg'
                      }`}
                    >
                      {getUniversityLogoImage(uni.name) ? (
                        <img
                          src={getUniversityLogoImage(uni.name)}
                          alt={`${uni.name} logo`}
                          className={isCompactTopUniversitiesLayout ? 'h-9 w-12 object-contain rounded-md' : 'h-12 w-12 object-contain rounded-md'}
                          loading="lazy"
                        />
                      ) : (
                        <span className="text-[11px] font-bold text-primary text-center leading-tight px-1">
                          {getUniversityLogoLabel(uni.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3
                        className={`font-semibold text-foreground leading-snug group-hover:text-primary transition-colors ${
                          isCompactTopUniversitiesLayout ? 'text-sm md:text-base' : 'text-lg'
                        }`}
                      >
                        {uni.name}
                      </h3>
                      {uni.website &&
                      destination.slug !== 'uk' &&
                      destination.slug !== 'australia' &&
                      destination.slug !== 'new-zealand' &&
                      destination.slug !== 'france' &&
                      destination.slug !== 'germany' &&
                      destination.slug !== 'austria' &&
                      destination.slug !== 'finland' &&
                      destination.slug !== 'switzerland' &&
                      destination.slug !== 'malta' &&
                      destination.slug !== 'georgia' &&
                      destination.slug !== 'monaco' ? (
                        <span
                          className="mt-1 block cursor-default truncate text-xs text-foreground md:text-sm"
                          aria-label={`Website (display only): ${uni.website.replace(/^https?:\/\//, '')}`}
                        >
                          {uni.website.replace(/^https?:\/\//, '')}
                        </span>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
              {(EUROPE_COUNTRY_DETAIL_SLUGS.has(destination.slug) ||
                ASIA_COUNTRY_DETAIL_SLUGS.has(destination.slug) ||
                destination.slug === 'usa' ||
                destination.slug === 'uk' ||
                destination.slug === 'canada' ||
                destination.slug === 'australia' ||
                destination.slug === 'new-zealand' ||
                destination.slug === 'germany') && (
                <div className="mt-8 flex justify-center">
                  <Button
                    type="button"
                    asChild
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border-2 border-primary bg-transparent text-primary hover:bg-primary hover:text-white h-11 px-6 py-2 font-semibold"
                  >
                    <Link to={`/universities?country=${destination.slug}`}>View More &gt;</Link>
                  </Button>
                </div>
              )}
            </div>
          </section>
        )}

        {destination.slug === 'france' && (
          <>
            <FrancePopularCourses />
            <FranceFaqs />
          </>
        )}

        {destination.slug === 'netherlands' && (
          <>
            <NetherlandsPopularCourses />
            <NetherlandsFaqs />
          </>
        )}

        {destination.slug === 'germany' && (
          <>
            <GermanyPopularCourses />
            <GermanyFaqs />
          </>
        )}

        {destination.slug === 'sweden' && (
          <>
            <SwedenPopularCourses />
            <SwedenFaqs />
          </>
        )}

        {destination.slug === 'austria' && (
          <AustriaPopularCourses />
        )}

        {destination.slug === 'denmark' && (
          <DenmarkPopularCourses />
        )}

        {destination.slug === 'finland' && (
          <>
            <FinlandPopularCourses />
            <FinlandFaqs />
          </>
        )}

        {destination.slug === 'switzerland' && (
          <>
            <SwitzerlandPopularCourses />
            <SwitzerlandFaqs />
          </>
        )}

        {destination.slug === 'cyprus' && (
          <>
            <CyprusPopularCourses />
            <CyprusFaqs />
          </>
        )}

        {destination.slug === 'malta' && (
          <>
            <MaltaPopularCourses />
            <MaltaFaqs />
          </>
        )}

        {destination.slug === 'mauritius' && (
          <>
            <MauritiusPopularCourses />
            <MauritiusFaqs />
          </>
        )}

        {destination.slug === 'vietnam' && (
          <>
            <VietnamPopularCourses />
            <VietnamFaqs />
          </>
        )}

        {destination.slug === 'georgia' && (
          <GeorgiaPopularCourses />
        )}

        {destination.slug === 'monaco' && (
          <MonacoPopularCourses />
        )}

        {destination.slug === 'greece' && (
          <GreecePopularCourses />
        )}

        {destination.slug === 'turkiye' && (
          <TurkeyPopularCourses />
        )}

        {destination.slug === 'china' && (
          <>
            <ChinaPopularCourses />
            <ChinaFaqs />
          </>
        )}

        {destination.slug === 'south-korea' && (
          <SouthKoreaPopularCourses />
        )}

        {destination.slug === 'uk' && (
          <>
            <UKPopularCourses />
            <UKFaqs />
          </>
        )}

        {destination.slug === 'canada' && (
          <>
            <CanadaPopularCourses />
            <CanadaFaqs />
          </>
        )}

        {destination.slug === 'australia' && (
          <>
            <AustraliaPopularCourses />
            <AustraliaFaqs />
          </>
        )}

        {destination.slug === 'new-zealand' && (
          <>
            <NewZealandPopularCourses />
            <NewZealandFaqs />
          </>
        )}

        {/* USA-specific: Popular Courses & Important Links */}
        {destination.slug === 'usa' && (
          <>
            <USAPopularCourses />
            <USAFaqs />
          </>
        )}

        {/* CTA */}
        <section className="bg-hero-gradient py-20">
          <div className="container-custom text-center scroll-reveal">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Study in {destination.name}?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Let our expert counselors guide you through the entire process — from university selection to visa approval.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="gold" size="lg" asChild>
                <Link to="/apply">Start Your Application</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10" asChild>
                <Link to="/book-counseling">Book Free Counseling</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
