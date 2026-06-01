import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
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
import IrelandPopularCourses from '@/components/destination/IrelandPopularCourses';
import IrelandFaqs from '@/components/destination/IrelandFaqs';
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
import abuDhabiImg from '@/assets/countries/abu-dhabi.jpg';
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
import irelandLeftImg from '@/assets/countries/ireland-left.png';
import irelandRightImg from '@/assets/countries/ireland-right.png';
import irelandHeroImg from '@/assets/countries/ireland.jpg';

// Dynamically import all university logos from the assets folder
const universityLogos = import.meta.glob('@/assets/universities/*.{png,jpg,jpeg,svg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/**
 * Resolves a university name to its logo asset path dynamically.
 */
function getUniversityAssetByName(name: string): string | undefined {
  // Common mapping for names that don't match filenames directly
  const manualMapping: Record<string, string> = {
    'University of Connecticut': 'uconn.png',
    'The University of British Columbia, Okanagan, British Columbia': 'ubc-can.png',
    'University of Alberta (Only UG)': 'alberta-can.png',
    "Queen's University (Only UG)": 'queens-can.png',
    "Queen's University": 'queens-can.png',
    'Northeastern University': 'northeastern-can.png',
    'University of Calgary Continuing Education': 'calgary-can.png',
    'University of Calgary': 'calgary-can.png',
    'York University, School of Continuing Education': 'york-can.png',
    'York University': 'york-can.png',
    'University of Waterloo': 'waterloo-can.png',
    'Fairleigh Dickinson University, Vancouver Campus': 'fdu-can.png',
    'University of Alberta in Partnership with Kaplan': 'alberta-kaplan-can.png',
    'Simon Fraser University through Fraser International College': 'sfu-fic-can.png',
    'Western University through Western International College': 'western-wic-can.png',
    'Wilfrid Laurier University through Wilfrid Laurier International College': 'laurier-wic-can.png',
    'Wilfrid Laurier University': 'laurier-can.png',
    'University of Manitoba through International College of Manitoba': 'manitoba-icm-can.png',
    'University of Lethbridge through ULethbridge International College Calgary': 'lethbridge-uic-can.png',
    'Toronto Metropolitan University through Toronto Metropolitan University International College': 'tmu-ic-can.png',
    'University of Victoria in Partnership with Kaplan': 'victoria-can.png',
    'Memorial University of Newfoundland': 'memorial-university-of-newfoundland-can.png',
    'Memorial University of Newfoundland, Grenfell Campus': 'memorial-university-of-newfoundland-grenfell-campus-can.png',
    'St. Francis Xavier University': 'stfx-can.png',
    'University of Niagara Falls Canada': 'unf-can.png',
    'University of Niagara Falls': 'unf-can.png',
    'Concordia University of Edmonton': 'cue-can.png',
    'City University in Canada': 'city-university-in-canada-can.png',
    'Niagara University in Ontario': 'niagara-university-can.png',
    'Niagara University (Only PG)': 'niagara-university-can.png',
    'Niagara University': 'niagara-university-can.png',
    'Humber Polytechnic': 'humber-can.png',
    'George Brown Polytechnic': 'george-brown-can.png',
    'Red Deer Polytechnic': 'red-deer-polytechnic-can.png',
    'Algoma University, Sault Ste. Marie, Ontario (Except South Asian students)': 'algoma-can.png',
    'Algoma University, Sault Ste. Marie, Ontario (Except South Asian Students)': 'algoma-can.png',
    'Algoma University': 'algoma-can.png',
    'Durham College': 'durham-college-can.png',
    'LaSalle College Montréal': 'lasalle-college-can.png',
    'LaSalle College Vancouver': 'lasalle-college-can.png',
    'LaSalle College': 'lasalle-college-can.png',
    'St. Clair College of Applied Arts & Technology': 'st-clair-college-can.png',
    'St. Clair College': 'st-clair-college-can.png',
    'Acsenda School of Management': 'acsenda-can.png',
    'Acsenda': 'acsenda-can.png',
    'EU Business School, Barcelona': 'eu-business-school.png',
    'EU Business School': 'eu-business-school.png',
    'Geneva Business School, Barcelona': 'geneva-business-school.png',
    'Geneva Business School': 'geneva-business-school.png',
    'UCAM International, Murcia': 'ucam.png',
    'UCAM': 'ucam.png',
    'Berlin School of Business and Innovation, Barcelona and Madrid campus': 'berlin-school-of-business-and-innovation.png',
    'Berlin School of Business and Innovation': 'berlin-school-of-business-and-innovation.png',
    'BSBI': 'berlin-school-of-business-and-innovation.png',
    'Swiss Business School, Barcelona Campus': 'swiss-business-school.png',
    'Swiss Business School': 'swiss-business-school.png',
    'C3S Business School, Barcelona': 'c3s-business-school.png',
    'C3S Business School': 'c3s-business-school.png',
    'Ecotur School, Valencia': 'ecotur.png',
    'Ecotur School': 'ecotur.png',
    'ENAE Business School, Murcia (Only PG)': 'enae.png',
    'ENAE Business School': 'enae.png',
    'IHMGS, International Hotel Management Gastronomy School': 'ihmgs.png',
    'IHMGS': 'ihmgs.png',
    'Barcelona Technology School, Barcelona': 'barcelona-technology-school.png',
    'Barcelona Technology School': 'barcelona-technology-school.png',
    'BTS': 'barcelona-technology-school.png',
    'LCI Barcelona, Barcelona': 'lci-barcelona.png',
    'LCI Barcelona': 'lci-barcelona.png',
    'Campus Spain, Madrid': 'campus-spain.png',
    'Campus Spain': 'campus-spain.png',
    'Universidad Europea (Madrid, Valencia, Canary Islands & other campuses)': 'universidad-europea.png',
    'Universidad Europea': 'universidad-europea.png',
    'Real Madrid Graduate School – Universidad Europea': 'real-madrid-graduate-school.png',
    'Real Madrid Graduate School': 'real-madrid-graduate-school.png',
    'Toulouse Business School, Barcelona Campus': 'toulouse-business-school.png',
    'Toulouse Business School': 'toulouse-business-school.png',
    'TBS': 'toulouse-business-school.png',
    'Adema University School, Mallorca': 'adema-university-school.png',
    'Adema University School': 'adema-university-school.png',
    'Euncet Business School, Barcelona': 'euncet-business-school.png',
    'Euncet Business School': 'euncet-business-school.png',
    'Hablandis Language School, Malaga': 'hablandis.png',
    'Hablandis Language School': 'hablandis.png',
    'Hablandis': 'hablandis.png',
    'ESSCA School of Management, Malaga': 'essca.png',
    'ESSCA School of Management': 'essca.png',
    'ESSCA': 'essca.png',
    'EAE Business School, Barcelona & Madrid': 'eae-business-school.png',
    'EAE Business School': 'eae-business-school.png',
    'EAE': 'eae-business-school.png',
    'UNIE University, Madrid': 'unie-university.png',
    'UNIE University': 'unie-university.png',
    'UNIE': 'unie-university.png',
    'Neuro Business School, Barcelona': 'neuro-business-school.png',
    'Neuro Business School': 'neuro-business-school.png',
    'MaestroMío Language School, Malaga and Madrid': 'maestromio.png',
    'MaestroMío Language School': 'maestromio.png',
    'MaestroMío': 'maestromio.png',
    'Maestro Mio Language School': 'maestromio.png',
    'Maestro Mio': 'maestromio.png',
    'UDIT-University of Design, Innovation and Technology, Madrid': 'udit.png',
    'UDIT-University of Design, Innovation and Technology': 'udit.png',
    'UDIT': 'udit.png',
    'University of Southern Denmark, Odense and Sonderborg Campus': 'sdu.png',
    'University of Southern Denmark': 'sdu.png',
    'SDU': 'sdu.png',
    'International Business Academy, Kolding': 'iba-denmark.png',
    'International Business Academy': 'iba-denmark.png',
    'IBA': 'iba-denmark.png',
    'VIA University College, Horsens and Herning Campus': 'via.png',
    'VIA University College': 'via.png',
    'VIA': 'via.png',
    'Copenhagen Academy of Digital Arts (Online & Blended Learning)': 'cada.png',
    'Copenhagen Academy of Digital Arts': 'cada.png',
    'CADA': 'cada.png',
    'University of Debrecen, Debrecen': 'university-of-debrecen.png',
    'University of Debrecen': 'university-of-debrecen.png',
    'Budapest University of Economics and Business, Budapest': 'budapest-university-of-economics-and-business.png',
    'Budapest University of Economics and Business': 'budapest-university-of-economics-and-business.png',
    'University of Pécs, Pécs': 'university-of-pecs.png',
    'University of Pécs': 'university-of-pecs.png',
    'University of Pecs, Pecs': 'university-of-pecs.png',
    'University of Pecs': 'university-of-pecs.png',
    'Szechenyi Istvan University (University of Gyor), Gyor': 'szechenyi-istvan-university.png',
    'Széchenyi István University (University of Győr)': 'szechenyi-istvan-university.png',
    'Szechenyi Istvan University': 'szechenyi-istvan-university.png',
    'University of Gyor': 'szechenyi-istvan-university.png',
    'University of Győr': 'szechenyi-istvan-university.png',
    'University of Miskolc': 'university-of-miskolc.png',
    'Corvinus University of Budapest, Budapest': 'corvinus-university.png',
    'Corvinus University of Budapest': 'corvinus-university.png',
    'Corvinus University': 'corvinus-university.png',
    'International Business School (IBS), Budapest (Except students from Punjab, Haryana & Kerala)': 'ibs-budapest.png',
    'International Business School (IBS), Budapest': 'ibs-budapest.png',
    'International Business School': 'ibs-budapest.png',
    'IBS': 'ibs-budapest.png',
    'Budapest Metropolitan University of Applied Science, Budapest': 'budapest-metropolitan.png',
    'Budapest Metropolitan University of Applied Science': 'budapest-metropolitan.png',
    'Budapest Metropolitan University of Applied Sciences, Budapest': 'budapest-metropolitan.png',
    'Budapest Metropolitan University of Applied Sciences': 'budapest-metropolitan.png',
    'Budapest Metropolitan University': 'budapest-metropolitan.png',
    'Wekerle International University, Budapest': 'wekerle-business-school.png',
    'Wekerle International University': 'wekerle-business-school.png',
    'Wekerle Business School': 'wekerle-business-school.png',
    'Hungarian University of Sports Science, Budapest': 'hungarian-sports-science.png',
    'Hungarian University of Sports Science': 'hungarian-sports-science.png',
    'John Von Neumann University, Kecskemét': 'john-von-neumann.png',
    'John von Neumann University': 'john-von-neumann.png',
    'John Von Neumann University': 'john-von-neumann.png',
    'John von Neumann University, Kecskemét': 'john-von-neumann.png',
    'Swiss Hotel Management School (SHMS), Montreux and Leysin': 'swiss-hotel-management-school.png',
    'Swiss Hotel Management School (SHMS), Montreux': 'swiss-hotel-management-school.png',
    'Swiss Hotel Management School': 'swiss-hotel-management-school.png',
    'SHMS': 'swiss-hotel-management-school.png',
    'Geneva Business School, Geneva': 'geneva-business-school.png',
    'Webster University Geneva, Geneva': 'webster-university-geneva.png',
    'Webster University Geneva': 'webster-university-geneva.png',
    'Webster Geneva': 'webster-university-geneva.png',
    'Swiss School of Business and Management (SSBM), Geneva': 'swiss-school-of-business-and-management.png',
    'Swiss School of Business and Management (SSBM)': 'swiss-school-of-business-and-management.png',
    'Swiss School of Business and Management': 'swiss-school-of-business-and-management.png',
    'SSBM': 'swiss-school-of-business-and-management.png',
    'GLION Institute of Higher Education, Montreux': 'glion.png',
    'GLION Institute of Higher Education': 'glion.png',
    'GLION': 'glion.png',
    'International Management Institute (IMI), Kastanienbaum, Luzern': 'imi-luzern.png',
    'International Management Institute (IMI)': 'imi-luzern.png',
    'International Management Institute': 'imi-luzern.png',
    'IMI': 'imi-luzern.png',
    'Cesar Ritz, Montreux': 'cesar-ritz.png',
    'Cesar Ritz': 'cesar-ritz.png',
    'César Ritz': 'cesar-ritz.png',
    'Hotel & Tourism Management Institute Switzerland (HTMi)': 'htmi.png',
    'Hotel and Tourism Management Institute Switzerland (HTMi)': 'htmi.png',
    'Hotel & Tourism Management Institute': 'htmi.png',
    'HTMi': 'htmi.png',
    'Culinary Arts Academy (CAA), Le Bouveret and Lucerne': 'culinary-arts-academy.png',
    'Culinary Arts Academy (CAA), Le Bouveret': 'culinary-arts-academy.png',
    'Culinary Arts Academy': 'culinary-arts-academy.png',
    'CAA': 'culinary-arts-academy.png',
    'Hotel Institute Montreux (HIM), Montreux': 'hotel-institute-montreux-logo.png',
    'Hotel Institute Montreux (HIM)': 'hotel-institute-montreux-logo.png',
    'Hotel Institute Montreux': 'hotel-institute-montreux-logo.png',
    'HIM': 'hotel-institute-montreux-logo.png',
    'American Institute of Applied Sciences in Switzerland (AUS)': 'american-institute-of-applied-sciences-in-switzerland-logo.png',
    'American Institute of Applied Sciences in Switzerland, La': 'american-institute-of-applied-sciences-in-switzerland-logo.png',
    'American Institute of Applied Sciences in Switzerland': 'american-institute-of-applied-sciences-in-switzerland-logo.png',
    'AUS': 'american-institute-of-applied-sciences-in-switzerland-logo.png',
    'EHL Swiss School of Tourism and Hospitality, Passugg': 'ehl-swiss-school-of-tourism-and-hospitality-logo.png',
    'EHL Swiss School of Tourism and Hospitality': 'ehl-swiss-school-of-tourism-and-hospitality-logo.png',
    'EHL Hospitality Business School, Lausanne': 'ehl-hospitality-business-school-lausanne-logo.png',
    'EHL Hospitality Business School': 'ehl-hospitality-business-school-lausanne-logo.png',
    'EHL': 'ehl-hospitality-business-school-lausanne-logo.png',
    'Swiss Education Academy, Montreux': 'swiss-education-academy-logo.png',
    'Swiss Education Academy': 'swiss-education-academy-logo.png',
    'Helvetic Business School, Vevey': 'helvetic-business-school-logo.png',
    'Helvetic Business School': 'helvetic-business-school-logo.png',
    'HBS': 'helvetic-business-school-logo.png',
    'Swiss Educational College, Weggis': 'swiss-educational-college-logo.png',
    'Swiss Educational College': 'swiss-educational-college-logo.png',
    'Bella Vista Institute of Higher Education': 'bella-vista-institute-of-higher-education-logo.png',
    'S P Jain School of Global Management, India Campus': 's-p-jain-school-of-global-management-india-campus-logo.png',
    'École Crea Genève, Geneva': 'ecole-crea-geneve-logo.png',
    'École Crea Genève': 'ecole-crea-geneve-logo.png',
    'Crea': 'ecole-crea-geneve-logo.png',
    'Vilnius University, Vilnius': 'vilnius-university-logo.png',
    'Vilnius University': 'vilnius-university-logo.png',
    'ISM University of Management and Economics': 'ism-university-of-management-and-economics-logo.png',
    'ISM University': 'ism-university-of-management-and-economics-logo.png',
    'ISM': 'ism-university-of-management-and-economics-logo.png',
    'Kazimieras Simonavicius University, Vilnius': 'kazimieras-simonavicius-university-logo.png',
    'Kazimieras Simonavicius University': 'kazimieras-simonavicius-university-logo.png',
    'Kazimieras Simonavicius': 'kazimieras-simonavicius-university-logo.png',
    'KSU': 'kazimieras-simonavicius-university-logo.png',
    'SMK College of Applied Sciences (Only UG)': 'smk-college-of-applied-sciences-logo.png',
    'SMK College of Applied Sciences': 'smk-college-of-applied-sciences-logo.png',
    'SMK College': 'smk-college-of-applied-sciences-logo.png',
    'SMK': 'smk-college-of-applied-sciences-logo.png',
    'University of Limassol, Nicosia': 'university-of-limassol-logo.png',
    'University of Limassol': 'university-of-limassol-logo.png',
    'UoL': 'university-of-limassol-logo.png',
    'Alte University': 'alte-university-logo.png',
    'Alte University in Georgia': 'alte-university-logo.png',
    'Alte': 'alte-university-logo.png',
    'Grigol Robakidze University': 'grigol-robakidze-university-logo.png',
    'Grigol Robakidze': 'grigol-robakidze-university-logo.png',
    'GRUNI': 'grigol-robakidze-university-logo.png',
    'International Black Sea University': 'international-black-sea-university-logo.png',
    'International Black Sea': 'international-black-sea-university-logo.png',
    'IBSU': 'international-black-sea-university-logo.png',
    'David Tvildiani Medical University, Tbilisi (Except Students from Gujarat)': 'david-tvildiani-medical-university-logo.png',
    'David Tvildiani Medical University': 'david-tvildiani-medical-university-logo.png',
    'David Tvildiani': 'david-tvildiani-medical-university-logo.png',
    'DTMU': 'david-tvildiani-medical-university-logo.png',
    'Caucasus University (Except students from Kerala)': 'caucasus-university-logo.png',
    'Caucasus University': 'caucasus-university-logo.png',
    'Caucasus': 'caucasus-university-logo.png',
    'University of Central Lancashire (UCLAN), Pyla': 'uclan-cyprus-logo.png',
    'University of Central Lancashire (UCLAN)': 'uclan-cyprus-logo.png',
    'University of Central Lancashire': 'uclan-cyprus-logo.png',
    'UCLAN': 'uclan-cyprus-logo.png',
    'Frederick University, Nicosia': 'frederick-university-logo.png',
    'Frederick University': 'frederick-university-logo.png',
    'Idea College, Malta (Except Students from Punjab)': 'idea-academy-malta-logo.png',
    'Idea College, Malta (Except Students from Punjab, Haryana & Kerala)': 'idea-academy-malta-logo.png',
    'Idea College, Malta': 'idea-academy-malta-logo.png',
    'Idea Academy, Malta (Except Students from Punjab, Haryana & Kerala)': 'idea-academy-malta-logo.png',
    'Idea College': 'idea-academy-malta-logo.png',
    'Idea Academy': 'idea-academy-malta-logo.png',
    'Ascencia Business School Malta': 'ascencia-business-school-malta-logo.png',
    'Ascencia Business School': 'ascencia-business-school-malta-logo.png',
    'Ascencia': 'ascencia-business-school-malta-logo.png',
    'London School of Commerce, Malta Campus': 'london-school-of-commerce-malta-campus-logo.png',
    'London School of Commerce': 'london-school-of-commerce-malta-campus-logo.png',
    'Global Business School - GBS Malta Campus': 'global-business-school-gbs-malta-campus-logo.png',
    'Global Business School – GBS Malta Campus': 'global-business-school-gbs-malta-campus-logo.png',
    'GBS Malta Campus': 'global-business-school-gbs-malta-campus-logo.png',
    'GBS Malta': 'global-business-school-gbs-malta-campus-logo.png',
    'Learnkey Training Institute': 'learnkey-training-institute-logo.png',
    'Learnkey': 'learnkey-training-institute-logo.png',
    'QAHE- Ulster University, London, Birmingham, London &...': 'ulster-uk.png',
    'QAHE- Ulster University, Birmingham, London': 'ulster-uk.png',
    'Ulster University': 'ulster-uk.png',
    "Regent's University London, London, England": 'regents-uk.png',
    "Regent’s University London, London": 'regents-uk.png',
    "Regent's University London": 'regents-uk.png',
    'The State University of New York at New Paltz (SUNY New Paltz)': 'suny-new-paltz-usa.png',
    'The State University of New York at New Paltz in USA': 'suny-new-paltz-usa.png',
    'The State University of New York at New Paltz': 'suny-new-paltz-usa.png',
    'SUNY New Paltz': 'suny-new-paltz-usa.png',
    'Missouri University of Science and Technology': 'missouri-s-and-t-usa.png',
    'University of California, Los Angeles Extension (UCLA Extension)': 'ucla-extension-usa.png',
    'University of California, Los Angeles Extension': 'ucla-extension-usa.png',
    'UCLA Extension': 'ucla-extension-usa.png',
    'University of California, Santa Cruz Silicon Valley Extension': 'ucsc-silicon-valley-extension-usa.png',
    'University of California, Santa Cruz, Silicon Valley': 'ucsc-silicon-valley-extension-usa.png',
    'UCSC Silicon Valley Extension': 'ucsc-silicon-valley-extension-usa.png',
    'Illinois State University': 'illinois-state-university-usa.png',
    'Oklahoma State University': 'oklahoma-state-university-usa.png',
    'Dalhousie University': 'dalhousie-can.png',
    'Dalhousie University, Halifax': 'dalhousie-can.png',
    'Embry Riddle Aeronautical University': 'embry-riddle-aeronautical-university-usa.png',
    'Embry-Riddle Aeronautical University': 'embry-riddle-aeronautical-university-usa.png',
    'State University of New York College at Old Westbury': 'state-university-of-new-york-college-at-old-westbury-usa.png',
    'SUNY Old Westbury': 'state-university-of-new-york-college-at-old-westbury-usa.png',
    'Oregon State University': 'oregon-state-university-usa.png',
    'The University of Oklahoma': 'the-university-of-oklahoma-usa.png',
    'University of Oklahoma': 'the-university-of-oklahoma-usa.png',
    'Wright State University': 'wright-state-university-usa.png',
    'Wichita State University': 'wichita-state-university-usa.png',
    'University of Louisiana at Lafayette': 'university-of-louisiana-at-lafayette-usa.png',
    'University of Nebraska-Lincoln': 'university-of-nebraska-lincoln-usa.png',
    'University of Nebraska at Omaha': 'university-of-nebraska-at-omaha-usa.png',
    'Texas State University, San Marcos': 'texas-state-university-san-marcos-usa.png',
    'Texas State University, San Marco': 'texas-state-university-san-marcos-usa.png',
    'Texas State University — Round Rock Campus': 'texas-state-university-round-rock-campus-usa.png',
    'Texas State University Rock Round Campus, Texas': 'texas-state-university-round-rock-campus-usa.png',
    'Widener University': 'widener-university-usa.png',
    'Long Island University, Post': 'liupost-usa.png',
    'Long Island University, Brooklyn': 'liubrooklyn-usa.png',
    'Central Michigan University (CMU Health)': 'central-michigan-university-usa.png',
    'University of Michigan-Flint': 'university-of-michigan-flint-usa.png',
    'Central Methodist University': 'central-methodist-university-usa.png',
    'Texas A&M University — Kingsville': 'texas-am-university-kingsville-usa.png',
    'Texas A&M University – Kingsville': 'texas-am-university-kingsville-usa.png',
    'Texas A&M University - Kingsville': 'texas-am-university-kingsville-usa.png',
    'Northwest Missouri State University': 'northwest-missouri-state-university-usa.png',
    'Missouri State University': 'missouri-state-university-usa.png',
    "Saint Mary's College of California": 'saint-marys-college-of-california-usa.png',
    'California Miramar University': 'california-miramar-university-usa.png',
    'Weber State University': 'weber-state-university-usa.png',
    'Western New England University': 'western-new-england-university-usa.png',
    'University of Wisconsin-La Crosse': 'university-of-wisconsin-la-crosse-usa.png',
    'University of Wisconsin–La Crosse': 'university-of-wisconsin-la-crosse-usa.png',
    'University of Wisconsin - La Crosse': 'university-of-wisconsin-la-crosse-usa.png',
    'University of Wisconsin-Superior': 'university-of-wisconsin-superior-usa.png',
    'University of Wisconsin–Superior': 'university-of-wisconsin-superior-usa.png',
    'University of Wisconsin - Superior': 'university-of-wisconsin-superior-usa.png',
    'University of Wisconsin-Eau Claire': 'university-of-wisconsin-eau-claire-usa.png',
    'University of Wisconsin–Eau Claire': 'university-of-wisconsin-eau-claire-usa.png',
    'University of Wisconsin - Eau Claire': 'university-of-wisconsin-eau-claire-usa.png',
    'University of Wisconsin-Stout': 'university-of-wisconsin-stout-usa.png',
    'University of Wisconsin–Stout': 'university-of-wisconsin-stout-usa.png',
    'University of Wisconsin - Stout': 'university-of-wisconsin-stout-usa.png',
    'Webster University': 'webster-university-usa.png',
    'Spartan College of Aeronautics and Technology': 'spartan-college-of-aeronautics-and-technology-usa.png',
    'Online Research Programs for High School Students': 'online-research-programs-for-high-school-students-usa.png',
    'North Broward Preparatory School': 'north-broward-preparatory-school-usa.png',
    'Windermere Preparatory Boarding School': 'windermere-preparatory-boarding-school-usa.png',
    'The Village Boarding School': 'the-village-boarding-school-usa.png',
    'Summer Discovery': 'summer-discovery-usa.png',
    'University of California, Los Angeles (Summer Programs)': 'summer-discovery-usa.png',
    'University of California, Berkeley (Summer Programs)': 'summer-discovery-usa.png',
    'University of Texas at Austin (Summer Programs)': 'summer-discovery-usa.png',
    'Dartmouth College (Summer Programs)': 'summer-discovery-usa.png',
    'Georgetown University (Summer Programs)': 'summer-discovery-usa.png',
    'University of Pennsylvania (Summer Programs)': 'summer-discovery-usa.png',
    'University of Michigan (Summer Programs)': 'summer-discovery-usa.png',
    'Vanderbilt University (Summer Programs)': 'summer-discovery-usa.png',
    'Yale University (Summer Programs)': 'summer-discovery-usa.png',
    'Cornell University (Summer Programs)': 'summer-discovery-usa.png',
    'IMG Academy Florida (Summer Programs)': 'summer-discovery-usa.png',
    'Foothill–De Anza Community College District': 'foothill-de-anza-community-college-district-usa.png',
    'Foothill-De Anza Community College District': 'foothill-de-anza-community-college-district-usa.png',
    'Foothill De Anza Community College': 'foothill-de-anza-community-college-district-usa.png',
    'Foothill–De Anza Community College': 'foothill-de-anza-community-college-district-usa.png',
    'Foothill-De Anza Community College': 'foothill-de-anza-community-college-district-usa.png',
    'Finger Lakes Community College': 'finger-lakes-community-college-usa.png',
    'Georgia State University': 'georgia-state-university-usa.png',
    'Georgia State University, Atlanta, Georgia': 'georgia-state-university-usa.png',
    'Georgia State University, Atlanta, Georgia (including ESL pathways)': 'georgia-state-university-usa.png',
    'San Diego State University': 'san-diego-state-university-usa.png',
    'San Diego State University, San Diego, California (Global Campus)': 'san-diego-state-university-usa.png',
    'Shoreline Community College': 'shoreline-community-college-usa.png',
    'Shoreline Community College, Shoreline': 'shoreline-community-college-usa.png',
    'The Contra Costa Community College District': 'the-contra-costa-community-college-district-usa.png',
    'Contra Costa Community College District': 'the-contra-costa-community-college-district-usa.png',
    'Contra Costa College': 'the-contra-costa-community-college-district-usa.png',
    'San Mateo Colleges of Silicon Valley': 'san-mateo-colleges-of-silicon-valley-usa.png',
    'San Mateo Colleges of Silicon Valley (Cañada and': 'san-mateo-colleges-of-silicon-valley-usa.png',
    'San Mateo Colleges of Silicon Valley (Cañada)': 'san-mateo-colleges-of-silicon-valley-usa.png',
    'Manipal Academy of Higher Education & American University of Antigua': 'mahe-aua.png',
    'Johns Hopkins University': 'johns-hopkins.png',
    'Arizona State University': 'arizona-state.png',
    'University of Massachusetts Amherst': 'umass-amherst.png',
    'Chitkara University & Arizona State University': 'chitkara-asu.png',
    'University of California, Riverside': 'ucr.png',
    'Virginia Tech Language and Culture Institute': 'virginia-tech.png',
    'University of Tennessee': 'tennessee.png',
    'University of South Florida': 'usf.png',
    'University of Bristol': 'bristol.png',
    'University of Birmingham': 'birmingham.png',
    'University of Glasgow': 'glasgow.png',
    'University of Leeds': 'leeds-icon.png',
    'University of Southampton': 'southampton-logo.png',
    'The University of Sheffield': 'sheffield-logo.png',
    'Durham University': 'durham-logo.png',
    'University of Nottingham': 'nottingham-logo.png',
    'Queen Mary University of London': 'queen-mary-logo.png',
    'University of Bath': 'bath-logo.png',
    'The University of New South Wales': 'unsw-logo.png',
    'Monash University, Melbourne (CRICOS Code 00008C)': 'monash-logo.png',
    'Monash University, Malaysia Campus': 'monash-university-malaysia-logo.png',
    'Monash University Malaysia (Malaysia)': 'monash-university-malaysia-logo.png',
    'Monash University Malaysia': 'monash-university-malaysia-logo.png',
    'Monash Malaysia': 'monash-university-malaysia-logo.png',
    'University of Southampton, Malaysia Campus': 'university-of-southampton-malaysia-logo.png',
    'University of Southampton, Malaysia': 'university-of-southampton-malaysia-logo.png',
    'Southampton Malaysia': 'university-of-southampton-malaysia-logo.png',
    'University of Nottingham, Malaysia Campus': 'university-of-nottingham-malaysia-logo.png',
    'University of Nottingham, Malaysia': 'university-of-nottingham-malaysia-logo.png',
    'Nottingham Malaysia': 'university-of-nottingham-malaysia-logo.png',
    'Universiti Sains Malaysia': 'universiti-sains-malaysia-logo.png',
    'Universiti Sains': 'universiti-sains-malaysia-logo.png',
    'USM': 'universiti-sains-malaysia-logo.png',
    'University of Wollongong, Malaysia Campus': 'university-of-wollongong-malaysia-logo.png',
    'University of Wollongong, Malaysia': 'university-of-wollongong-malaysia-logo.png',
    'UOW Malaysia': 'university-of-wollongong-malaysia-logo.png',
    "Taylor's University, Malaysia": 'taylors-university-malaysia-logo.png',
    "Taylor's University": 'taylors-university-malaysia-logo.png',
    'Taylors University': 'taylors-university-malaysia-logo.png',
    'University of Reading Malaysia, (Only UG)': 'university-of-reading-malaysia-logo.png',
    'University of Reading Malaysia': 'university-of-reading-malaysia-logo.png',
    'Reading Malaysia': 'university-of-reading-malaysia-logo.png',
    'Heriot-Watt University, Malaysia Campus': 'heriot-watt-university-malaysia-campus-logo.png',
    'Heriot-Watt University, Malaysia': 'heriot-watt-university-malaysia-campus-logo.png',
    'Heriot-Watt Malaysia': 'heriot-watt-university-malaysia-campus-logo.png',
    'Universiti Utara Malaysia': 'universiti-utara-malaysia-logo.png',
    'Universiti Utara': 'universiti-utara-malaysia-logo.png',
    'UUM': 'universiti-utara-malaysia-logo.png',
    'Swinburne University of Technology, Sarawak': 'swinburne-university-of-technology-sarawak-campus-logo.png',
    'Swinburne University of Technology, Sarawak Campus': 'swinburne-university-of-technology-sarawak-campus-logo.png',
    'Swinburne Sarawak': 'swinburne-university-of-technology-sarawak-campus-logo.png',
    'University of Kuala Lumpur': 'university-of-kuala-lumpur-logo.png',
    'UniKL': 'university-of-kuala-lumpur-logo.png',
    'Sunway University, Petaling Jaya': 'sunway-university-petaling-jaya-logo.png',
    'Sunway University': 'sunway-university-petaling-jaya-logo.png',
    'Asia Pacific University of Technology and Innovation (APU)': 'asia-pacific-university-logo.png',
    'Asia Pacific University of Technology And Innovation': 'asia-pacific-university-logo.png',
    'Asia Pacific University': 'asia-pacific-university-logo.png',
    'APU': 'asia-pacific-university-logo.png',
    'Universiti Malaysia Pahang Al-Sultan Abdullah, Pekan': 'universiti-malaysia-pahang-al-sultan-abdullah-logo.png',
    'Universiti Malaysia Pahang Al-Sultan Abdullah, Pekan District': 'universiti-malaysia-pahang-al-sultan-abdullah-logo.png',
    'Universiti Malaysia Pahang Al-Sultan Abdullah': 'universiti-malaysia-pahang-al-sultan-abdullah-logo.png',
    'UMPSA': 'universiti-malaysia-pahang-al-sultan-abdullah-logo.png',
    'Universiti Tun Abdul Razak': 'universiti-tun-abdul-razak-logo.png',
    'UNIRAZAK': 'universiti-tun-abdul-razak-logo.png',
    'Tunku Abdul Rahman University of Management and Technology': 'tunku-abdul-rahman-university-logo.png',
    'Tunku Abdul Rahman University': 'tunku-abdul-rahman-university-logo.png',
    'TARUMT': 'tunku-abdul-rahman-university-logo.png',
    'TAR UMT': 'tunku-abdul-rahman-university-logo.png',
    'MILA University': 'mila-university-logo.png',
    'MILA': 'mila-university-logo.png',
    'City University Malaysia': 'city-university-malaysia-logo.png',
    'City University': 'city-university-malaysia-logo.png',
    'Sunway Le Cordon Bleu, Malaysia': 'sunway-le-cordon-bleu-logo.png',
    'Sunway Le Cordon Bleu': 'sunway-le-cordon-bleu-logo.png',
    'Le Cordon Bleu Malaysia': 'sunway-le-cordon-bleu-logo.png',
    'INTI International University': 'inti-international-university-logo.png',
    'INTI University': 'inti-international-university-logo.png',
    'INTI': 'inti-international-university-logo.png',
    'Raffles University, Malaysia Campus': 'raffles-university-logo.png',
    'Raffles University': 'raffles-university-logo.png',
    'Raffles College of Higher Education, Malaysia': 'raffles-university-logo.png',
    'Raffles College of Higher Education': 'raffles-university-logo.png',
    'Raffles College': 'raffles-university-logo.png',
    'MDIS Malaysia, Gelang Patah': 'mdis-malaysia-logo.png',
    'MDIS Malaysia': 'mdis-malaysia-logo.png',
    'Lincoln University College, Kota Bharu': 'lincoln-university-college-logo.png',
    'Lincoln University College': 'lincoln-university-college-logo.png',
    'Lincoln University': 'lincoln-university-college-logo.png',
    'Asia e University': 'asia-e-university-logo.png',
    'Alfa University College, Subang Jaya': 'alfa-university-college-logo.png',
    'Alfa University College': 'alfa-university-college-logo.png',
    'Alfa University': 'alfa-university-college-logo.png',
    'Synergy University Malaysia': 'synergy-university-malaysia-logo.png',
    'Synergy University': 'synergy-university-malaysia-logo.png',
    'The University of Queensland, Brisbane (CRICOS Code 00025B)': 'uq-logo.png',
    'University of Western Australia, Perth (CRICOS Code 00126G)': 'uwa-logo.png',
    'Adelaide University, Adelaide (CRICOS Code 04249J)': 'adelaide-logo.png',
    'University of Technology Sydney, Sydney (CRICOS Code 00099F)': 'uts-logo.png',
    'RMIT University, Melbourne (CRICOS Code 00122A)': 'rmit-logo.png',
    'Macquarie University, Sydney (CRICOS Code 00002J)': 'macquarie-logo.png',
    'University of Wollongong, Wollongong (CRICOS Code 00102E)': 'wollongong-logo.png',
    'The University of Newcastle, Newcastle (CRICOS Code 00109J)': 'newcastle-logo.png',
    'University of Auckland, Auckland': 'auckland-logo.png',
    'University of Otago, Dunedin': 'otago-logo.png',
    'University of Waikato, Hamilton': 'waikato-logo.png',
    'Massey University, Palmerston North': 'massey-logo.png',
    'Victoria University of Wellington, Wellington': 'victoria-wellington-logo.png',
    'University of Canterbury, Christchurch': 'canterbury-logo.png',
    'Lincoln University, Lincoln': 'lincoln-logo.png',
    'Auckland University of Technology, Auckland': 'aut-logo.png',
    'Unitec Institute of Technology, Auckland': 'unitec-logo.png',
    'Otago Polytechnic, Dunedin & Auckland': 'otago-polytechnic-logo.png',
    'Emlyon Business School': 'emlyon-business-school.png',
    'Skema Business School, Paris': 'skema-business-school.png',
    'Skema Business School': 'skema-business-school.png',
    'SKEMA Business School': 'skema-business-school.png',
    'SKEMA Business School, Dubai Campus': 'skema-business-school.png',
    'NEOMA Business School, Rouen': 'neoma-business-school.png',
    'Excelia Group, La Rochelle': 'excelia-group.png',
    'Paris School of Business, Paris': 'paris-school-of-business.png',
    'EM Strasbourg Business School': 'em-strasbourg-business-school.png',
    'Rennes School of Business, Rennes': 'rennes-school-of-business.png',
    'Montpellier Business School, Montpellier': 'montpellier-business-school.png',
    'ICN Business School, Nancy and Paris Campus': 'icn-business-school.png',
    'ESSCA School of Management, Angers': 'essca-school-of-management.png',
    'Batterjee Medical College': 'batterjee-medical-college-logo.png',
    'Batterjee Medical College, Dubai Campus': 'batterjee-medical-college-logo.png',
    'Istituto Marangoni': 'istituto-marangoni-logo.png',
    'Istituto Marangoni Fashion and Design School, Milan': 'istituto-marangoni.png',
    'Istituto Marangoni Fashion and Design School, Dubai': 'istituto-marangoni-logo.png',
    'Istituto Marangoni, Mumbai, India and Dubai, UAE': 'istituto-marangoni-logo.png',
    'Webster University Athens': 'webster-university-athens-logo.png',
    'The American College of Greece': 'the-american-college-of-greece-logo.png',
    'Luxembourg School of Business': 'luxembourg-school-of-business-logo.png',
    'Shinawatra University': 'shinawatra-university-logo.png',
    'Le Cordon Bleu Dusit': 'le-cordon-bleu-dusit-logo.png',
    'Turiba University': 'turiba-university-logo.png',
    'Baltic International Academy': 'baltic-international-academy-logo.png',
    'University of Stirling, RAK Campus': 'university-of-stirling-rak-logo.png',
    'American University of Ras Al Khaimah': 'american-university-of-ras-al-khaimah-logo.png',
    'Bath Spa University, Ras Al-Khaimah': 'bath-spa-university-rak-logo.png',
    'University of Greater Manchester, Ras Al Khaimah': 'university-of-greater-manchester-rak-logo.png',
    'Northwood University, RAK Campus': 'northwood-university-rak-logo.png',
    'Jaipur National University (Only UG)': 'jaipur-national-university-rak-logo.png',
    'International American University, RAK Campus': 'international-american-university-rak-logo.png',
    'Whitecliffe College, RAK Campus': 'whitecliffe-college-rak-logo.png',
    'Royal Roads University': 'royal-roads-university-rak-logo.png',
    'Ajman University': 'ajman-university-logo.png',
    'Global University College, Ajman': 'global-university-college-ajman-logo.png',
    'Success Point College (SPC), Sharjah': 'success-point-college-sharjah-logo.png',
    'Britts Imperial University College, Sharjah': 'britts-imperial-university-college-logo.png',
    'Constructor University': 'constructor-university.png',
    'Steinbeis University, Berlin (Only PG)': 'steinbeis-university-berlin.png',
    'SRH University, Berlin, Hamburg, Leipzig, Dresden, Munich and Heidelberg Campuses': 'srh-university-germany.png',
    'HHL Leipzig Graduate School of Management': 'hhl-leipzig.png',
    'SRH Fernhochschule - The Distance Learning University, Riedlingen': 'srh-fernhochschule-riedlingen.png',
    'Northern Institute of Technology Management (NIT), Hamburg': 'nit-hamburg.png',
    'Hamburg University of Technology (TUHH), Hamburg': 'tuhh-hamburg.png',
    'FOM Hochschule - University of Applied Sciences for Economics and Management, Essen': 'fom-hochschule-essen.png',
    'EBS University, Wiesbaden': 'ebs-university-wiesbaden.png',
    'International School of Management, Dortmund': 'ism-dortmund.png',
    'International Business School (IBS), Vienna (Except students from Punjab, Haryana & Kerala)': 'ibs-vienna-logo.png',
    'University of Sustainability - Charlotte Fresenius Private University': 'university-of-sustainability-charlotte-fresenius-logo.png',
    'Curtin Mauritius': 'curtin-singapore-logo.png',
    'Middlesex University, Mauritius Campus': 'middlesex-university-mauritius.png',
    'Paris School of Technology & Business': 'paris-school-of-business.png',
    'RMIT University, Vietnam Campus': 'rmit-university-vietnam-logo.png',
    'RMIT University Vietnam': 'rmit-university-vietnam-logo.png',
    'RMIT Vietnam': 'rmit-university-vietnam-logo.png',
    'British University Vietnam, Hung Yen': 'british-university-vietnam-logo.png',
    'British University Vietnam': 'british-university-vietnam-logo.png',
    'BUV': 'british-university-vietnam-logo.png',
    'HCMC University of Economics and Finance (UEF)': 'uef-vietnam-logo.png',
    'HCMC University of Economics and Finance': 'uef-vietnam-logo.png',
    'UEF': 'uef-vietnam-logo.png',
    'Keiser University Vietnam, Hanoi': 'keiser-university-vietnam-logo.png',
    'Keiser University Vietnam': 'keiser-university-vietnam-logo.png',
    'University of Nottingham Ningbo China': 'nottingham-ningbo.png',
    'University of Nottingham Ningbo, China': 'nottingham-ningbo.png',
    'University of Nottingham Ningbo China in China': 'nottingham-ningbo.png',
    'City University of Macau': 'city-university-of-macau.png',
    'United International College, Zhuhai (Only UG)': 'united-international-college-zhuhai-only-ug.png',
    'United International College, Zhuhai': 'united-international-college-zhuhai-only-ug.png',
    'United International College': 'united-international-college-zhuhai-only-ug.png',
    'Technological University of the Shannon: Midlands Midwest': 'technological-university-of-the-shannon.png',
    'RCSI University of Medicine and Health Sciences': 'rcsi-university-of-medicine.png',
    'Shannon College of Hotel Management, A college of University of Galway': 'shannon-college.png',
    'Kyungdong University, Goseong': 'kyungdong-university-logo.png',
    'Kyungdong University': 'kyungdong-university-logo.png',
    'Catholic Kwandong University': 'catholic-kwandong-university-logo.png',
    'Korean Bible University': 'korean-bible-university-logo.png',
    'Kangwon National University': 'kangwon-national-university-logo.png',
    'Hanil University, Wanju': 'hanil-university-logo.png',
    'Hanil University': 'hanil-university-logo.png',
    'Namseoul University': 'namseoul-university-logo.png',
    'Daeshin University': 'daeshin-university-logo.png',
    'Daegu University': 'daegu-university-logo.png',
    'Kyongbuk Science University': 'kyongbuk-science-university-logo.png',
    'Dhurakij Pundit University': 'dhurakij-pundit-university-logo.png',
    'National University of Singapore (Summer Discovery)': 'nus-summer-discovery-logo.png',
  };

  const normalizeForFile = (value: string) => value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  const cleanedName = name.replace(/\s+/g, ' ').trim();
  const noParentheses = cleanedName.replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
  const beforeComma = noParentheses.split(',')[0]?.trim() ?? '';
  const beforeDash = noParentheses.split(' - ')[0]?.trim() ?? '';

  const manualFilename = manualMapping[name];
  const candidateBases = new Set<string>(
    [cleanedName, noParentheses, beforeComma, beforeDash].map(normalizeForFile).filter(Boolean)
  );
  const candidateFilenames = new Set<string>();
  candidateBases.forEach((base) => {
    candidateFilenames.add(`${base}-logo.png`);
    candidateFilenames.add(`${base}.png`);
  });
  if (manualFilename) {
    candidateFilenames.add(manualFilename.toLowerCase());
  }

  const logoKeys = Object.keys(universityLogos);
  const assetKey = logoKeys.find(key => {
    const lowerKey = key.toLowerCase();
    // Special case for Marangoni campuses to use the same logo
    if (name.toLowerCase().includes('istituto marangoni') && lowerKey.endsWith('istituto-marangoni-logo.png')) {
      return true;
    }
    for (const candidate of candidateFilenames) {
      if (lowerKey.endsWith(candidate)) return true;
    }
    return false;
  });

  if (assetKey) return universityLogos[assetKey];

  // Fallback: fuzzy token match for names with location/campus suffixes.
  const stopWords = new Set([
    'the',
    'of',
    'and',
    'for',
    'in',
    'university',
    'universities',
    'school',
    'college',
    'campus',
    'campuses',
    'applied',
    'sciences',
    'institute',
    'technology',
  ]);
  const tokens = normalizeForFile(noParentheses)
    .split('-')
    .filter((token) => token.length > 2 && !stopWords.has(token));

  if (tokens.length === 0) return undefined;

  const fuzzyAssetKey = logoKeys.find((key) => {
    const fileBase = key.toLowerCase().split('/').pop()?.replace(/\.(png|jpg|jpeg|svg|webp)$/i, '') ?? '';
    return tokens.every((token) => fileBase.includes(token));
  });

  return fuzzyAssetKey ? universityLogos[fuzzyAssetKey] : undefined;
}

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
  ireland: irelandHeroImg,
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


/** Order matches the "Best Universities in Canada" grid; full list remains in destination data elsewhere. */
const CANADA_BEST_UNIVERSITIES_TOP_NAMES = [
  'The University of British Columbia, Okanagan, British Columbia',
  'University of Alberta (Only UG)',
  'University of Waterloo',
  "Queen's University (Only UG)",
  'University of Calgary Continuing Education',
  'University of Ottawa',
  'Dalhousie University',
  'Northeastern University',
  'York University, School of Continuing Education',
  'University of Victoria in Partnership with Kaplan',
] as const;

const IRELAND_BEST_UNIVERSITIES_TOP_NAMES = [
  'Trinity College Dublin, Dublin',
  'University College Dublin, Dublin',
  'University of Galway, Galway',
  'University College Cork, Ireland',
  'University of Limerick, Limerick',
  'Dublin City University, Dublin',
  'Maynooth University, Maynooth',
  'Technological University Dublin, Dublin',
  'Munster Technological University, Cork and Kerry Campuses',
  'RCSI University of Medicine and Health Sciences',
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

  /** UK, Australia, New Zealand, Germany, France, Finland, Spain, Italy, Switzerland, Malta: first 10 in data = hero grid. Canada and Ireland use fixed lists of 10. */
  const universitiesForTopSection =
    destination.slug === 'canada'
      ? (CANADA_BEST_UNIVERSITIES_TOP_NAMES.map((name) =>
          destination.universities.find((u) => u.name === name)
        ).filter((u) => u != null) as typeof destination.universities)
      : destination.slug === 'ireland'
      ? (IRELAND_BEST_UNIVERSITIES_TOP_NAMES.map((name) =>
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
      'Batterjee Medical College': 'BMC',
      'Batterjee Medical College, Dubai Campus': 'BMC',
    };

    return labels[name] || name.split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  };

  const getUniversityLogoImage = (name: string) => {
    return getUniversityAssetByName(name);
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
    ireland: {
      title: 'Cost of Studying in Ireland',
      currencyLabel: 'Annual Expenses in €',
      rows: [
        { type: 'Tuition Fees for one-year (Indicative)', value: '15000' },
        { type: 'Living and Accommodation', value: '12000' },
        { type: 'Airfare to Ireland (Indicative)', value: '700' },
        { type: 'Visa Fees', value: '195' },
      ],
      total: '27895',
      imageLeft: irelandLeftImg,
      imageRight: irelandRightImg,
      imageLeftAlt: 'Gothic cathedral in Dublin with yellow double-decker bus',
      imageRightAlt: 'Student holding the Irish flag',
      insights:
        'Ireland has made huge strides in economic development in the last few decades and has improved its living conditions better than most of the countries in the world. Ireland has a highly-advanced ‘knowledge economy’ emphasizing on the sectors of agribusiness, life sciences and financial services & technology. This country ranks first for high-value foreign direct investment (FDI) flows and performs better than most countries measure of well-being such as jobs & earnings, health status, education & skills and work-life balance in the Better Life Index. IT Services, Financial Services, Renewable Energy, Business Services, Medical/Health & Pharmaceutical Industry are the top industries for employment opportunities.',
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
                  <Select
                    value={selectedEuropeCountry}
                    onValueChange={setSelectedEuropeCountry}
                  >
                    <SelectTrigger className="h-12 w-full bg-white text-foreground border-white/30 focus:ring-2 focus:ring-white/40">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      {europeCountries.map((europeCountry) => (
                        <SelectItem key={europeCountry.name} value={europeCountry.name}>
                          {europeCountry.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                  <Select
                    value={selectedAsiaCountry}
                    onValueChange={setSelectedAsiaCountry}
                  >
                    <SelectTrigger className="h-12 w-full bg-white text-foreground border-white/30 focus:ring-2 focus:ring-white/40">
                      <SelectValue placeholder="Select Country" />
                    </SelectTrigger>
                    <SelectContent>
                      {asiaCountries.map((asiaCountry) => (
                        <SelectItem key={asiaCountry.name} value={asiaCountry.name}>
                          {asiaCountry.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
          destination.slug !== 'ireland' &&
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
          destination.slug !== 'europe' &&
          destination.slug !== 'asia' &&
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
                        isCompactTopUniversitiesLayout ? 'h-14 w-16 rounded-md' : 'h-16 w-16 rounded-lg'
                      }`}
                    >
                      {getUniversityLogoImage(uni.name) ? (
                        <img
                          src={getUniversityLogoImage(uni.name)}
                          alt={`${uni.name} logo`}
                          className={isCompactTopUniversitiesLayout ? 'h-11 w-14 object-contain rounded-md' : 'h-14 w-14 object-contain rounded-md'}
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

        {destination.slug === 'ireland' && (
          <>
            <IrelandPopularCourses />
            <IrelandFaqs />
          </>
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
