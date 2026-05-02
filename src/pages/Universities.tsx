import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { destinations } from '@/data/destinations';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type UniversityItem = {
  name: string;
  ranking?: string;
  countrySlug: string;
  countryName: string;
  location?: string;
  website?: string;
  logoSrc?: string;
  /** When true, only the Apply Now CTA is shown (full width). */
  applyOnly?: boolean;
};

type FeaturedUniversityMeta = {
  displayName: string;
  location: string;
  website: string;
  logoSrc?: string;
};

const universityCountries = destinations.filter(
  (destination) => destination.slug !== 'asia' && destination.slug !== 'europe' && destination.universities.length > 0
);

const allCountriesValue = 'all';
const defaultCountrySlug = universityCountries[0]?.slug ?? 'usa';

const featuredUniversityMeta: Record<string, FeaturedUniversityMeta> = {
  'University of Connecticut': {
    displayName: 'University of Connecticut, Storrs, Connecticut (Public Ivy)',
    location: 'Storrs Campus',
    website: 'uconn.edu/',
    logoSrc: '/universities/uconn.png',
  },
  'University of Bristol': {
    displayName: 'University of Bristol',
    location: 'Bristol, England',
    website: 'www.bristol.ac.uk',
    logoSrc: '/universities/bristol.png',
  },
  'The University of New South Wales': {
    displayName: 'The University of New South Wales, Sydney (CRICOS Code 00098G)',
    location: 'Sydney and Canberra, Australia',
    website: 'www.unsw.edu.au',
    logoSrc: '/universities/unsw-logo.png',
  },
  'Trinity College Dublin (Ireland)': {
    displayName: 'Trinity College Dublin, Dublin',
    location: 'Dublin',
    website: 'www.tcd.ie',
    logoSrc: '/universities/trinity-college-dublin.png',
  },
  'Constructor University': {
    displayName: 'Constructor University',
    location: 'Bremen, Germany',
    website: 'https://www.jacobs-university.de',
    logoSrc: '/universities/constructor-university.png',
  },
  'Linnaeus University, Kalmar and Växjö': {
    displayName: 'Linnaeus University, Kalmar and Växjö',
    location: 'Växjö Kalmar',
    website: 'lnu.se/en/',
    logoSrc: '/universities/linnaeus-university-logo.png',
  },
  'Aalto University, Espoo': {
    displayName: 'Aalto University, Espoo',
    location: 'Otaniemi, Espoo',
    website: 'www.aalto.fi/en',
    logoSrc: '/universities/aalto-university-logo.png',
  },
  'University of Birmingham, Dubai Campus': {
    displayName: 'University of Birmingham, Dubai Campus',
    location: 'Dubai',
    website: 'www.birmingham.ac.uk/dubai',
    logoSrc: '/universities/university-of-birmingham-dubai.png',
  },
};

function formatWebsiteForCard(website: string): string {
  return website.trim().replace(/^https?:\/\//i, '').replace(/^www\./i, '');
}

const usaDropdownUniversities: UniversityItem[] = [
  { name: 'University of Connecticut', countrySlug: 'usa', countryName: 'USA', location: 'Storrs Campus', website: 'uconn.edu/', logoSrc: '/universities/uconn.png' },
  { name: 'Manipal Academy of Higher Education & American University of Antigua', countrySlug: 'usa', countryName: 'USA', location: 'Dublin, Ohio and Antigua', website: 'https://go.auamed.org/india', logoSrc: '/universities/mahe-aua.png' },
  { name: 'Johns Hopkins University', countrySlug: 'usa', countryName: 'USA', location: 'Baltimore, Maryland', website: 'https://www.jhu.edu/', logoSrc: '/universities/johns-hopkins.png' },
  { name: 'Arizona State University', countrySlug: 'usa', countryName: 'USA', location: 'Tempe, Arizona', website: 'www.asu.edu', logoSrc: '/universities/arizona-state.png' },
  { name: 'University of Massachusetts Amherst', countrySlug: 'usa', countryName: 'USA', location: 'Amherst, Massachusetts', website: 'https://www.umass.edu/', logoSrc: '/universities/umass-amherst.png' },
  { name: 'Chitkara University & Arizona State University', countrySlug: 'usa', countryName: 'USA', location: 'Chandigarh, India and Arizona, USA', website: 'https://www.chitkara.edu.in/global/', logoSrc: '/universities/chitkara-asu.png' },
  { name: 'University of California, Riverside', countrySlug: 'usa', countryName: 'USA', location: 'Riverside, California', website: 'business.ucr.edu/undergraduate', logoSrc: '/universities/ucr.png' },
  { name: 'Virginia Tech Language and Culture Institute', countrySlug: 'usa', countryName: 'USA', location: 'Blacksburg, Virginia', website: 'www.lci.vt.edu', logoSrc: '/universities/virginia-tech.png' },
  { name: 'University of South Florida', countrySlug: 'usa', countryName: 'USA', location: 'Tampa, St. Petersburg, Sarasota', website: 'www.usf.edu', logoSrc: '/universities/usf.png' },
  { name: 'Illinois Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Illinois', website: 'https://www.iit.edu/' },
  { name: 'The University of Tennessee', countrySlug: 'usa', countryName: 'USA', location: 'Knoxville, Tennessee', website: 'https://www.utk.edu/', logoSrc: '/universities/tennessee.png' },
  { name: 'Drexel University', countrySlug: 'usa', countryName: 'USA', location: 'Philadelphia, Pennsylvania', website: 'www.drexel.edu' },
  { name: 'Lehigh University', countrySlug: 'usa', countryName: 'USA', location: 'Bethlehem, Pennsylvania', website: 'https://www2.lehigh.edu/' },
  { name: 'Stevens Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Hoboken, New Jersey', website: 'https://www.stevens.edu/' },
  { name: 'Southern Methodist University', countrySlug: 'usa', countryName: 'USA', location: 'Dallas, Texas', website: 'https://www.smu.edu/' },
  { name: 'University of Miami (School of Engineering)', countrySlug: 'usa', countryName: 'USA', location: 'Coral Gables, Florida', website: 'https://www.coe.miami.edu/' },
  { name: 'George Mason University', countrySlug: 'usa', countryName: 'USA', location: 'Fairfax County, Virginia', website: 'https://www.gmu.edu/' },
  { name: 'The University of Oklahoma', countrySlug: 'usa', countryName: 'USA', location: 'Norman, Oklahoma', website: 'https://www.ou.edu/' },
  { name: 'Colorado State University', countrySlug: 'usa', countryName: 'USA', location: 'Fort Collins, Colorado', website: 'www.colostate.edu' },
  { name: 'Oregon State University', countrySlug: 'usa', countryName: 'USA', location: 'Corvallis, Oregon', website: 'https://oregonstate.edu/' },
  { name: 'University of Illinois at Chicago', countrySlug: 'usa', countryName: 'USA', location: 'Chicago, Illinois', website: 'www.uic.edu' },
  { name: 'The University of Alabama', countrySlug: 'usa', countryName: 'USA', location: 'Tuscaloosa, Alabama', website: 'www.ua.edu/' },
  { name: 'Keck Graduate Institute (KGI)', countrySlug: 'usa', countryName: 'USA', location: 'Claremont, California', website: 'https://www.kgi.edu/' },
  { name: 'University of Utah', countrySlug: 'usa', countryName: 'USA', location: 'Salt Lake City, Utah', website: 'www.utah.edu' },
  { name: 'University of Delaware', countrySlug: 'usa', countryName: 'USA', location: 'Newark, Delaware', website: 'www.udel.edu' },
  { name: 'Miami University, Ohio', countrySlug: 'usa', countryName: 'USA', location: 'Oxford, Ohio', website: 'https://miamioh.edu/' },
  { name: 'University of Vermont', countrySlug: 'usa', countryName: 'USA', location: 'Burlington, Vermont', website: 'https://www.uvm.edu/' },
  { name: 'University of Oregon', countrySlug: 'usa', countryName: 'USA', location: 'Eugene, Oregon', website: 'https://uoregon.edu/' },
  { name: 'The Chicago School', countrySlug: 'usa', countryName: 'USA', location: 'Chicago, Anaheim, Dallas, Los Angeles, Washington DC', website: 'https://www.thechicagoschool.edu/' },
  { name: 'University of Cincinnati', countrySlug: 'usa', countryName: 'USA', location: 'Uptown Campus, Cincinnati, Ohio', website: 'www.uc.edu' },
  { name: 'University of Western States', countrySlug: 'usa', countryName: 'USA', location: 'Portland, Oregon', website: 'https://www.uws.edu/' },
  { name: 'Ohio University, Athens', countrySlug: 'usa', countryName: 'USA', location: 'Athens, Ohio', website: 'https://www.ohio.edu/' },
  { name: 'University of the Pacific', countrySlug: 'usa', countryName: 'USA', location: 'Stockton, California', website: 'www.pacific.edu' },
  { name: 'University of Kansas', countrySlug: 'usa', countryName: 'USA', location: 'Lawrence, Kansas', website: 'www.ku.edu' },
  { name: 'University of Tulsa', countrySlug: 'usa', countryName: 'USA', location: 'Tulsa, Oklahoma', website: 'https://utulsa.edu/' },
  { name: 'Montclair State University', countrySlug: 'usa', countryName: 'USA', location: 'Montclair, New Jersey', website: 'www.montclair.edu' },
  { name: 'University of Maryland, Baltimore County', countrySlug: 'usa', countryName: 'USA', location: 'Baltimore Campus', website: 'https://www.umbc.edu/' },
  { name: 'University of Tennessee at Chattanooga', countrySlug: 'usa', countryName: 'USA', location: 'Chattanooga, Tennessee', website: 'https://www.utc.edu/' },
  { name: 'University at Albany, The State University of New York', countrySlug: 'usa', countryName: 'USA', location: 'Albany, New York', website: 'https://www.albany.edu/' },
  { name: 'University of Dayton', countrySlug: 'usa', countryName: 'USA', location: 'Dayton, Ohio', website: 'www.udayton.edu' },
  { name: 'University of Colorado Denver', countrySlug: 'usa', countryName: 'USA', location: 'Denver, Colorado', website: 'www.ucdenver.edu' },
  { name: 'Southern Illinois University, Carbondale', countrySlug: 'usa', countryName: 'USA', location: 'Carbondale, Illinois', website: 'https://siu.edu/' },
  { name: 'University of Colorado, Colorado Springs', countrySlug: 'usa', countryName: 'USA', location: 'Colorado Springs, Colorado', website: 'www.uccs.edu/' },
  { name: 'The State University of New York at Buffalo (SUNY Buffalo)', countrySlug: 'usa', countryName: 'USA', location: 'Buffalo, New York', website: 'https://www.buffalo.edu/' },
  { name: 'State University of New York at Geneseo (SUNY Geneseo)', countrySlug: 'usa', countryName: 'USA', location: 'Geneseo, New York', website: 'www.geneseo.edu' },
  { name: 'SUNY Polytechnic Institute (SUNY Poly)', countrySlug: 'usa', countryName: 'USA', location: 'Utica, New York', website: 'https://sunypoly.edu' },
  { name: 'The State University of New York at New Paltz (SUNY New Paltz)', countrySlug: 'usa', countryName: 'USA', location: 'New Paltz, New York', website: 'https://www.newpaltz.edu/' },
  { name: 'State University of New York at Fredonia (SUNY Fredonia)', countrySlug: 'usa', countryName: 'USA', location: 'Fredonia', website: 'www.fredonia.edu/' },
  { name: 'State University of New York College at Old Westbury', countrySlug: 'usa', countryName: 'USA', location: 'Old Westbury, New York', website: 'https://www.oldwestbury.edu/' },
  { name: 'State University of New York at Oswego (SUNY Oswego)', countrySlug: 'usa', countryName: 'USA', location: 'Oswego, New York', website: 'https://ww1.oswego.edu/' },
  { name: 'Queens College, City University of New York', countrySlug: 'usa', countryName: 'USA', location: 'Flushing, Queens, New York City', website: 'www.qc.cuny.edu' },
  { name: 'Louisiana State University', countrySlug: 'usa', countryName: 'USA', location: 'Baton Rouge, Louisiana', website: 'www.lsu.edu' },
  { name: 'Worcester Polytechnic Institute', countrySlug: 'usa', countryName: 'USA', location: 'Worcester, Massachusetts', website: 'https://www.wpi.edu/' },
  { name: 'Washington State University', countrySlug: 'usa', countryName: 'USA', location: 'Pullman, Tri-Cities, Everett, Vancouver', website: 'www.wsu.edu' },
  { name: 'University of Nebraska-Lincoln', countrySlug: 'usa', countryName: 'USA', location: 'Lincoln, Nebraska', website: 'www.unl.edu' },
  { name: 'University of Alabama at Birmingham', countrySlug: 'usa', countryName: 'USA', location: 'Birmingham, Alabama', website: 'www.uab.edu' },
  { name: 'Virginia Commonwealth University', countrySlug: 'usa', countryName: 'USA', location: 'Richmond, Virginia', website: 'https://www.vcu.edu/' },
  { name: 'Saint Louis University', countrySlug: 'usa', countryName: 'USA', location: 'St. Louis, Missouri', website: 'www.slu.edu' },
  { name: 'Missouri University of Science and Technology', countrySlug: 'usa', countryName: 'USA', location: 'Rolla, Missouri', website: 'www.mst.edu' },
  { name: 'Clark University', countrySlug: 'usa', countryName: 'USA', location: 'Worcester, Massachusetts', website: 'https://www.clarku.edu/' },
  { name: 'University of Massachusetts Lowell', countrySlug: 'usa', countryName: 'USA', location: 'Lowell, Massachusetts', website: 'www.uml.edu' },
  { name: 'Massachusetts College of Pharmacy and Health Sciences', countrySlug: 'usa', countryName: 'USA', location: 'Boston, Massachusetts', website: 'www.mcphs.edu' },
  { name: 'University of Massachusetts Boston', countrySlug: 'usa', countryName: 'USA', location: 'Boston, Massachusetts', website: 'www.umb.edu' },
  { name: 'University of Massachusetts Dartmouth', countrySlug: 'usa', countryName: 'USA', location: 'Dartmouth, Massachusetts', website: 'www.umassd.edu' },
  { name: 'Suffolk University', countrySlug: 'usa', countryName: 'USA', location: 'Boston, Massachusetts', website: 'www.suffolk.edu' },
  { name: 'University of New Hampshire', countrySlug: 'usa', countryName: 'USA', location: 'Durham, New Hampshire', website: 'www.unh.edu' },
  { name: 'Adelphi University', countrySlug: 'usa', countryName: 'USA', location: 'Garden City, New York', website: 'www.adelphi.edu' },
  { name: 'University of Idaho', countrySlug: 'usa', countryName: 'USA', location: 'Moscow, Idaho', website: 'www.uidaho.edu' },
  { name: 'San Jose State University', countrySlug: 'usa', countryName: 'USA', location: 'San Jose, California', website: 'https://www.sjsu.edu/' },
  { name: 'California State University, Long Beach', countrySlug: 'usa', countryName: 'USA', location: 'Long Beach, California', website: 'https://www.csulb.edu/' },
  { name: 'California State University, Fullerton', countrySlug: 'usa', countryName: 'USA', location: 'Fullerton, California', website: 'https://www.fullerton.edu/' },
  { name: 'San Francisco State University', countrySlug: 'usa', countryName: 'USA', location: 'San Francisco, California', website: 'www.sfsu.edu' },
  { name: 'California State University, Chico', countrySlug: 'usa', countryName: 'USA', location: 'Chico, California', website: 'https://www.csuchico.edu/' },
  { name: 'California State University, Los Angeles', countrySlug: 'usa', countryName: 'USA', location: 'Los Angeles, California', website: 'https://www.calstatela.edu/' },
  { name: 'California State University, Northridge', countrySlug: 'usa', countryName: 'USA', location: 'Northridge, California', website: 'gcoe.uno.edu/international' },
  { name: 'California State University, Fresno', countrySlug: 'usa', countryName: 'USA', location: 'Fresno, California', website: 'www.fresnostate.edu' },
  { name: 'California State University, East Bay', countrySlug: 'usa', countryName: 'USA', location: 'Hayward, California', website: 'www.csueastbay.edu/' },
  { name: 'California State University, Channel Islands', countrySlug: 'usa', countryName: 'USA', location: 'Camarillo, California', website: 'www.csuci.edu/' },
  { name: 'California State University, Sacramento', countrySlug: 'usa', countryName: 'USA', location: 'Sacramento, California', website: 'https://www.csus.edu/' },
  { name: 'California State University, Bakersfield', countrySlug: 'usa', countryName: 'USA', location: 'Bakersfield, California', website: 'https://www.csub.edu/' },
  { name: 'California State University, Dominguez Hills', countrySlug: 'usa', countryName: 'USA', location: 'Dominguez Hills, California', website: 'www.csudh.edu/' },
  { name: 'California State University, Stanislaus', countrySlug: 'usa', countryName: 'USA', location: 'Turlock, California', website: 'https://www.csustan.edu/' },
  { name: 'California State University, San Bernardino', countrySlug: 'usa', countryName: 'USA', location: 'San Bernardino, California', website: 'https://www.csusb.edu/' },
  { name: 'Sonoma State University', countrySlug: 'usa', countryName: 'USA', location: 'Rohnert Park, California', website: 'www.sonoma.edu/' },
  { name: 'University of California, Irvine (Division of Continuing Education)', countrySlug: 'usa', countryName: 'USA', location: 'Irvine, California', website: 'https://ce.uci.edu/' },
  { name: 'University of California, Berkeley Extension', countrySlug: 'usa', countryName: 'USA', location: 'Berkeley, California', website: 'https://extension.berkeley.edu/' },
  { name: 'University of California, Los Angeles Extension (UCLA Extension)', countrySlug: 'usa', countryName: 'USA', location: 'Los Angeles, California', website: 'https://www.uclaextension.edu/' },
  { name: 'University of California, Santa Cruz Silicon Valley Extension', countrySlug: 'usa', countryName: 'USA', location: 'Santa Clara, California', website: 'https://www.ucsc.edu/' },
  { name: 'California State Polytechnic University, Pomona', countrySlug: 'usa', countryName: 'USA', location: 'Pomona, California', website: 'www.cpp.edu/ndext.html' },
  { name: 'Seattle University', countrySlug: 'usa', countryName: 'USA', location: 'Seattle, Washington', website: 'www.seattleu.edu/' },
  { name: 'University of Central Florida (Only MS)', countrySlug: 'usa', countryName: 'USA', location: 'Orlando, Florida', website: 'https://www.ucf.edu/' },
  { name: 'New Jersey Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Newark, New Jersey', website: 'www.njit.edu' },
  { name: 'Rochester Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Rochester, New York', website: 'www.rit.edu/' },
  { name: 'Fairleigh Dickinson University', countrySlug: 'usa', countryName: 'USA', location: 'Metropolitan, Teaneck and Florham campuses', website: 'www.fdu.edu/' },
  { name: 'Portland State University (Only UG)', countrySlug: 'usa', countryName: 'USA', location: 'Portland, Oregon', website: 'https://www.pdx.edu/' },
  { name: 'Florida Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Melbourne, Florida', website: 'www.fit.edu' },
  { name: 'Pace University, Westchester and New York City Campus', countrySlug: 'usa', countryName: 'USA', location: 'New York City and Westchester', website: 'www.pace.edu' },
  { name: 'Drew University', countrySlug: 'usa', countryName: 'USA', location: 'Madison, New Jersey', website: 'www.drew.edu' },
  { name: 'Lycoming College', countrySlug: 'usa', countryName: 'USA', location: 'Williamsport, Pennsylvania', website: 'https://www.lycoming.edu/' },
  { name: 'Whittier College (Only UG)', countrySlug: 'usa', countryName: 'USA', location: 'Whittier, California', website: 'https://whittier.edu/' },
  { name: 'Savannah College of Art and Design, Savannah and Atlanta', countrySlug: 'usa', countryName: 'USA', location: 'Savannah, Georgia', website: 'www.scad.edu/' },
  { name: 'DePaul University', countrySlug: 'usa', countryName: 'USA', location: 'Chicago, Illinois', website: 'www.depaul.edu' },
  { name: 'University of South Dakota', countrySlug: 'usa', countryName: 'USA', location: 'Vermillion, South Dakota', website: 'https://www.usd.edu/' },
  { name: 'University of Hartford (West Hartford, Connecticut) (Direct Application Only)', countrySlug: 'usa', countryName: 'USA', location: 'West Hartford, Connecticut', website: 'www.hartford.edu' },
  { name: 'Sacred Heart University', countrySlug: 'usa', countryName: 'USA', location: 'Fairfield, Connecticut', website: 'www.sacredheart.edu/' },
  { name: 'Florida International University', countrySlug: 'usa', countryName: 'USA', location: 'Miami, Florida', website: 'www.fiu.edu' },
  { name: 'Kent State University', countrySlug: 'usa', countryName: 'USA', location: 'Kent, Ohio', website: 'www.kent.edu' },
  { name: 'The University of Toledo (Only UG)', countrySlug: 'usa', countryName: 'USA', location: 'Toledo, Ohio', website: 'https://www.utoledo.edu/' },
  { name: 'University of Denver', countrySlug: 'usa', countryName: 'USA', location: 'Denver, Colorado', website: 'https://daniels.du.edu/' },
  { name: 'Embry Riddle Aeronautical University', countrySlug: 'usa', countryName: 'USA', location: 'Daytona Beach, Florida', website: 'https://erau.edu/' },
  { name: 'Mississippi State University', countrySlug: 'usa', countryName: 'USA', location: 'Oktibbeha County, Mississippi', website: 'www.msstate.edu' },
  { name: 'University of New Mexico', countrySlug: 'usa', countryName: 'USA', location: 'Albuquerque, New Mexico', website: 'www.unm.edu' },
  { name: 'Illinois State University', countrySlug: 'usa', countryName: 'USA', location: 'Normal, Illinois', website: 'www.Illinoisstate.edu' },
  { name: 'Oklahoma State University', countrySlug: 'usa', countryName: 'USA', location: 'Stillwater, Oklahoma', website: 'https://go.okstate.edu/' },
  { name: 'Rowan University', countrySlug: 'usa', countryName: 'USA', location: 'Glassboro, New Jersey', website: 'https://www.rowan.edu/' },
  { name: 'University of Wisconsin Milwaukee', countrySlug: 'usa', countryName: 'USA', location: 'Washington County, Milwaukee', website: 'www.uwm.edu' },
  { name: 'Marquette University', countrySlug: 'usa', countryName: 'USA', location: 'Milwaukee, Wisconsin', website: 'https://www.marquette.edu/' },
  { name: 'Ball State University', countrySlug: 'usa', countryName: 'USA', location: 'Muncie, Indiana', website: 'https://www.bsu.edu/' },
  { name: 'Cleveland State University', countrySlug: 'usa', countryName: 'USA', location: 'Cleveland, Ohio', website: 'www.csuohio.edu' },
  { name: 'Indiana University of Pennsylvania', countrySlug: 'usa', countryName: 'USA', location: 'Indiana, Pennsylvania', website: 'www.iup.edu' },
  { name: 'Wright State University', countrySlug: 'usa', countryName: 'USA', location: 'Dayton, Ohio', website: 'www.wright.edu' },
  { name: 'Wichita State University', countrySlug: 'usa', countryName: 'USA', location: 'Wichita, Kansas', website: 'www.Wichita.edu' },
  { name: 'Northern Arizona University', countrySlug: 'usa', countryName: 'USA', location: 'Flagstaff, Arizona', website: 'www.nau.edu' },
  { name: 'University of North Texas', countrySlug: 'usa', countryName: 'USA', location: 'Denton, Texas', website: 'www.unt.edu' },
  { name: 'University of North Texas at Frisco', countrySlug: 'usa', countryName: 'USA', location: 'Frisco, Texas', website: 'https://frisco.unt.edu/' },
  { name: 'University of Missouri, St. Louis', countrySlug: 'usa', countryName: 'USA', location: 'St. Louis, Missouri', website: 'https://www.umsl.edu/' },
  { name: 'Middle Tennessee State University', countrySlug: 'usa', countryName: 'USA', location: 'Murfreesboro, Tennessee', website: 'www.mtsu.edu/' },
  { name: 'University of Louisiana at Lafayette', countrySlug: 'usa', countryName: 'USA', location: 'Lafayette, Louisiana', website: 'https://louisiana.edu/' },
  { name: 'University of Nebraska at Omaha', countrySlug: 'usa', countryName: 'USA', location: 'Omaha, Nebraska', website: 'https://www.unomaha.edu/' },
  { name: 'The University of Memphis', countrySlug: 'usa', countryName: 'USA', location: 'Memphis, Tennessee', website: 'www.memphis.edu' },
  { name: 'Tennessee Tech University', countrySlug: 'usa', countryName: 'USA', location: 'Cookeville, Tennessee', website: 'www.tntech.edu' },
  { name: 'Texas State University, San Marcos', countrySlug: 'usa', countryName: 'USA', location: 'San Marcos, Texas', website: 'www.txstate.edu' },
  { name: 'Texas State University — Round Rock Campus', countrySlug: 'usa', countryName: 'USA', location: 'Round Rock, Texas', website: 'www.txstate.edu' },
  { name: 'University of North Florida', countrySlug: 'usa', countryName: 'USA', location: 'Jacksonville, Florida', website: 'https://www.unf.edu/' },
  { name: 'Florida Atlantic University', countrySlug: 'usa', countryName: 'USA', location: 'Boca Raton, Florida', website: 'https://www.fau.edu/' },
  { name: 'Nova Southeastern University', countrySlug: 'usa', countryName: 'USA', location: 'Davie, Florida', website: 'www.nova.edu' },
  { name: 'University of South Alabama', countrySlug: 'usa', countryName: 'USA', location: 'Mobile, Alabama', website: 'www.southalabama.edu/' },
  { name: 'Montana State University', countrySlug: 'usa', countryName: 'USA', location: 'Bozeman, Montana', website: 'www.montana.edu' },
  { name: 'Gannon University', countrySlug: 'usa', countryName: 'USA', location: 'Erie, Pennsylvania', website: 'https://www.gannon.edu/' },
  { name: 'The University of Scranton', countrySlug: 'usa', countryName: 'USA', location: 'Scranton, Pennsylvania', website: 'www.scranton.edu/' },
  { name: 'Milwaukee School of Engineering', countrySlug: 'usa', countryName: 'USA', location: 'Milwaukee, Wisconsin', website: 'www.msoe.edu' },
  { name: 'Auburn University at Montgomery', countrySlug: 'usa', countryName: 'USA', location: 'Montgomery, Alabama', website: 'www.aum.edu' },
  { name: 'Hofstra University', countrySlug: 'usa', countryName: 'USA', location: 'Long Island, New York', website: 'www.hofstra.edu' },
  { name: 'Kennesaw State University', countrySlug: 'usa', countryName: 'USA', location: 'Kennesaw, Georgia', website: 'www.kennesaw.edu/' },
  { name: 'Widener University', countrySlug: 'usa', countryName: 'USA', location: 'Chester, Pennsylvania', website: 'https://www.widener.edu/' },
  { name: 'Indiana Institute of Technology', countrySlug: 'usa', countryName: 'USA', location: 'Fort Wayne, Indiana', website: 'https://www.indianatech.edu/' },
  { name: 'Kutztown University of Pennsylvania', countrySlug: 'usa', countryName: 'USA', location: 'Kutztown, Pennsylvania', website: 'https://www.kutztown.edu/' },
  { name: 'Roosevelt University', countrySlug: 'usa', countryName: 'USA', location: 'Chicago and Schaumburg, Illinois', website: 'https://www.roosevelt.edu/' },
  { name: 'Purdue University Northwest', countrySlug: 'usa', countryName: 'USA', location: 'Hammond, Indiana', website: 'https://www.pnw.edu/' },
  { name: 'Long Island University, Post', countrySlug: 'usa', countryName: 'USA', location: 'Post, New York', website: 'www.liu.edu/post' },
  { name: 'Long Island University, Brooklyn', countrySlug: 'usa', countryName: 'USA', location: 'Brooklyn, New York', website: 'www.liu.edu' },
  {
    name: 'Texas A & M University, Corpus Christi',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Corpus Christi, Texas',
    website: 'https://www.tamucc.edu/',
  },
  { name: 'Western Kentucky University', countrySlug: 'usa', countryName: 'USA', location: 'Bowling Green, Kentucky', website: 'www.wku.edu' },
  { name: 'Lamar University', countrySlug: 'usa', countryName: 'USA', location: 'Beaumont, Texas', website: 'https://www.lamar.edu/' },
  { name: 'Southeast Missouri State University', countrySlug: 'usa', countryName: 'USA', location: 'Cape Girardeau, Missouri', website: 'www.semo.edu' },
  { name: 'Pacific Lutheran University', countrySlug: 'usa', countryName: 'USA', location: 'Tacoma, Washington', website: 'www.plu.edu' },
  { name: 'Youngstown State University', countrySlug: 'usa', countryName: 'USA', location: 'Youngstown, Ohio', website: 'www.ysu.edu' },
  { name: 'William Paterson University', countrySlug: 'usa', countryName: 'USA', location: 'Wayne, New Jersey', website: 'https://www.wpunj.edu/' },
  { name: 'California Baptist University', countrySlug: 'usa', countryName: 'USA', location: 'Riverside, California', website: 'www.calbaptist.edu' },
  { name: 'Arkansas State University', countrySlug: 'usa', countryName: 'USA', location: 'Jonesboro, Arkansas', website: 'www.astate.edu' },
  { name: 'University of Illinois Springfield', countrySlug: 'usa', countryName: 'USA', location: 'Springfield, Illinois', website: 'https://www.uis.edu/' },
  {
    name: 'McMurry University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Abilene, Texas (Only UG)',
    website: 'https://mcm.edu/',
  },
  {
    name: 'Care Hope College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Jupiter, Florida (Only UG)',
    website: 'https://www.carehope.edu/',
  },
  {
    name: 'Lewis University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Romeoville, Illinois and Albuquerque, New Mexico',
    website: 'www.lewisu.edu/',
  },
  { name: 'Governors State University', countrySlug: 'usa', countryName: 'USA', location: 'Chicago, Illinois', website: 'https://www.govst.edu/' },
  {
    name: 'South Dakota School of Mines & Technology',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Rapid City, South Dakota',
    website: 'https://www.sdsmt.edu/',
  },
  { name: 'Woodbury University', countrySlug: 'usa', countryName: 'USA', location: 'Burbank, California', website: 'https://woodbury.edu/' },
  {
    name: 'Southern Illinois University Edwardsville',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Edwardsville, Illinois',
    website: 'www.siue.edu/',
  },
  {
    name: 'Western Illinois University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Macomb and Quad Cities, Illinois',
    website: 'www.wiu.edu/',
  },
  { name: 'University of New Haven', countrySlug: 'usa', countryName: 'USA', location: 'West Haven, Connecticut', website: 'www.newhaven.edu' },
  { name: 'Dakota State University', countrySlug: 'usa', countryName: 'USA', location: 'Madison, South Dakota', website: 'www.dsu.edu' },
  { name: 'Pittsburg State University', countrySlug: 'usa', countryName: 'USA', location: 'Pittsburg, Kansas', website: 'www.pittstate.edu' },
  { name: 'Missouri Southern State University', countrySlug: 'usa', countryName: 'USA', location: 'Joplin, Missouri', website: 'https://www.mssu.edu/' },
  { name: 'University of Bridgeport', countrySlug: 'usa', countryName: 'USA', location: 'Bridgeport, Connecticut', website: 'www.bridgeport.edu' },
  {
    name: 'Murray State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Murray, Kentucky',
    website: 'https://www.murraystate.edu/',
  },
  { name: 'Marshall University', countrySlug: 'usa', countryName: 'USA', location: 'Huntington, West Virginia', website: 'https://www.marshall.edu/' },
  { name: 'Duquesne University', countrySlug: 'usa', countryName: 'USA', location: 'Pittsburgh, Pennsylvania', website: 'https://www.duq.edu/' },
  {
    name: 'University of the Potomac',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Washington, D.C. and Virginia',
    website: 'https://potomac.edu/',
  },
  { name: 'University of Louisville', countrySlug: 'usa', countryName: 'USA', location: 'Louisville, Kentucky', website: 'https://louisville.edu/' },
  { name: 'Yeshiva University', countrySlug: 'usa', countryName: 'USA', location: 'New York City', website: 'https://www.yu.edu/' },
  {
    name: 'Bryant University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Smithfield, Rhode Island (Only PG)',
    website: 'https://www.bryant.edu/',
  },
  { name: 'Southern Utah University', countrySlug: 'usa', countryName: 'USA', location: 'Cedar City, Utah', website: 'https://www.suu.edu/' },
  {
    name: 'Midwestern State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Wichita Falls, Texas',
    website: 'www.mwsu.edu',
  },
  {
    name: 'New York Institute of Technology',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'New York',
    website: 'www.nyit.edu',
  },
  { name: 'Bay Atlantic University', countrySlug: 'usa', countryName: 'USA', location: 'Washington, D.C.', website: 'https://bau.edu/' },
  {
    name: 'University of Central Oklahoma',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Edmond, Oklahoma',
    website: 'www.uco.edu',
  },
  {
    name: 'Central Methodist University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Fayette, Missouri',
    website: 'https://www.centralmethodist.edu/',
  },
  {
    name: 'Central Michigan University (CMU Health)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Mount Pleasant, Michigan',
    website: 'www.cmich.edu',
  },
  { name: 'Eastern Michigan University', countrySlug: 'usa', countryName: 'USA', location: 'Ypsilanti, Michigan', website: 'www.emich.edu/' },
  {
    name: 'Grand Valley State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Allendale, Michigan',
    website: 'www.gvsu.edu/',
  },
  {
    name: 'Lawrence Technological University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Southfield, Michigan',
    website: 'www.ltu.edu',
  },
  {
    name: 'University of Michigan-Flint',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Flint, Michigan',
    website: 'https://www.umflint.edu/',
  },
  {
    name: 'Texas A&M University — Kingsville',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Kingsville, Texas',
    website: 'https://www.tamuk.edu/',
  },
  {
    name: 'Radford University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Radford, Virginia',
    website: 'https://www.radford.edu/',
  },
  {
    name: 'University of Central Arkansas',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Conway, Arkansas',
    website: 'https://uca.edu/',
  },
  {
    name: 'University of North Carolina at Pembroke',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Pembroke, North Carolina',
    website: 'https://www.uncp.edu/',
  },
  {
    name: 'Felician University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Rutherford, New Jersey',
    website: 'https://felician.edu/',
  },
  { name: 'Saint Leo University', countrySlug: 'usa', countryName: 'USA', location: 'St. Leo, Florida', website: 'www.saintleo.edu' },
  { name: 'Midway University', countrySlug: 'usa', countryName: 'USA', location: 'Midway, Kentucky', website: 'https://www.midway.edu/' },
  {
    name: 'University of North Carolina Wilmington',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Wilmington, North Carolina',
    website: 'https://uncw.edu/',
  },
  {
    name: 'Johnson & Wales University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Providence, Rhode Island',
    website: 'www.jwu.edu',
  },
  {
    name: 'Northwest Missouri State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Maryville, Missouri',
    website: 'www.nwmissouri.edu',
  },
  {
    name: 'South University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Savannah, Georgia and Tampa, Florida',
    website: 'https://www.southuniversity.edu/',
  },
  {
    name: 'Missouri State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Springfield, Missouri',
    website: 'www.missouristate.edu',
  },
  {
    name: 'Maryville University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'St. Louis, Missouri',
    website: 'https://www.maryville.edu/',
  },
  {
    name: 'California Lutheran University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Thousand Oaks, California',
    website: 'https://www.callutheran.edu/',
  },
  {
    name: 'Saint Mary\'s College of California',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Moraga, California',
    website: 'https://www.stmarys-ca.edu/',
  },
  {
    name: 'California Miramar University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Diego, California',
    website: 'https://www.calmu.edu/',
  },
  { name: 'Weber State University', countrySlug: 'usa', countryName: 'USA', location: 'Ogden, Utah', website: 'www.weber.edu/' },
  { name: 'The University of Tampa', countrySlug: 'usa', countryName: 'USA', location: 'Tampa, Florida', website: 'www.ut.edu' },
  { name: 'Xavier University', countrySlug: 'usa', countryName: 'USA', location: 'Cincinnati, Ohio', website: 'https://www.xavier.edu/' },
  {
    name: 'Jessup University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Rocklin and San Jose, California',
    website: 'https://jessup.edu/',
  },
  {
    name: 'Southern New Hampshire University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Manchester, New Hampshire',
    website: 'www.snhu.edu',
  },
  {
    name: 'University of Southern Indiana',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Evansville, Indiana',
    website: 'https://www.usi.edu/',
  },
  { name: 'Arcadia University', countrySlug: 'usa', countryName: 'USA', location: 'Glenside, Pennsylvania', website: 'https://www.arcadia.edu/' },
  {
    name: 'Stevenson University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Baltimore, Maryland',
    website: 'https://www.stevenson.edu/',
  },
  { name: 'Troy University', countrySlug: 'usa', countryName: 'USA', location: 'Troy, Alabama', website: 'www.troy.edu' },
  {
    name: 'University of North Alabama',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Florence, Alabama',
    website: 'https://www.una.edu/',
  },
  { name: 'Texas Wesleyan University', countrySlug: 'usa', countryName: 'USA', location: 'Fort Worth, Texas', website: 'www.txwes.edu' },
  { name: 'Dallas Baptist University', countrySlug: 'usa', countryName: 'USA', location: 'Dallas, Texas', website: 'https://www.dbu.edu/' },
  {
    name: 'Thomas Jefferson University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Philadelphia, Pennsylvania',
    website: 'www.jefferson.edu',
  },
  {
    name: 'York College of Pennsylvania',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'York, Pennsylvania',
    website: 'https://www.ycp.edu/',
  },
  {
    name: 'University of South Carolina Upstate',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Spartanburg, South Carolina',
    website: 'https://uscupstate.edu/',
  },
  {
    name: 'University of St. Thomas',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Saint Paul, Minnesota',
    website: 'www.stthomas.edu/',
  },
  {
    name: 'Southwest Minnesota State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Marshall, Minnesota',
    website: 'www.smsu.edu/',
  },
  {
    name: 'City University of Seattle',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Seattle, Washington',
    website: 'https://www.cityu.edu/',
  },
  {
    name: 'Campbellsville University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Campbellsville, Kentucky',
    website: 'https://www.campbellsville.edu/',
  },
  {
    name: 'Western New England University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Springfield, Massachusetts',
    website: 'www.wne.edu',
  },
  { name: 'Rivier University', countrySlug: 'usa', countryName: 'USA', location: 'Nashua, New Hampshire', website: 'www.rivier.edu' },
  { name: 'Northwood University', countrySlug: 'usa', countryName: 'USA', location: 'Midland, Michigan', website: 'www.northwood.edu' },
  {
    name: 'Rider University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Lawrence Township, New Jersey',
    website: 'www.rider.edu',
  },
  { name: 'Valparaiso University', countrySlug: 'usa', countryName: 'USA', location: 'Valparaiso, Indiana', website: 'www.valpo.edu' },
  { name: 'Trine University', countrySlug: 'usa', countryName: 'USA', location: 'Angola, Indiana', website: 'www.trine.edu/' },
  {
    name: 'Saginaw Valley State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'University Center, Michigan',
    website: 'www.svsu.edu',
  },
  {
    name: 'Slippery Rock University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Slippery Rock, Pennsylvania',
    website: 'www.sru.edu',
  },
  {
    name: 'Golden Gate University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Francisco, California (Only Graduate)',
    website: 'www.ggu.edu',
  },
  {
    name: 'Westcliff University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Irvine and San Francisco, California',
    website: 'www.westcliff.edu/',
  },
  {
    name: 'University of Wisconsin-Superior',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Superior, Wisconsin',
    website: 'https://www.uwsuper.edu/',
  },
  {
    name: 'University of Wisconsin-Eau Claire',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Eau Claire and Barron County, Wisconsin',
    website: 'https://www.uwec.edu/',
  },
  {
    name: 'University of Wisconsin-La Crosse',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'La Crosse, Wisconsin',
    website: 'www.uwlax.edu',
  },
  {
    name: 'University of Wisconsin-Stout',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Stout, Wisconsin',
    website: 'www.uwstout.edu/',
  },
  {
    name: 'Western Oregon University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Monmouth and Salem, Oregon',
    website: 'https://wou.edu/',
  },
  {
    name: 'Charleston Southern University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Charleston, South Carolina',
    website: 'www.csuniv.edu',
  },
  {
    name: 'Marymount University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Arlington, Virginia',
    website: 'https://marymount.edu/',
  },
  {
    name: 'DeVry University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Downers Grove, Illinois',
    website: 'www.devry.edu',
  },
  {
    name: 'East Carolina University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Greenville, North Carolina',
    website: 'www.ecu.edu/',
  },
  {
    name: 'James Madison University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Harrisonburg, Virginia (Online)',
    website: 'www.jmu.edu',
  },
  { name: 'Tiffin University', countrySlug: 'usa', countryName: 'USA', location: 'Tiffin, Ohio', website: 'www.tiffin.edu/' },
  {
    name: 'Franklin University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Columbus, Ohio',
    website: 'www.franklin.edu/',
  },
  {
    name: 'Post University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Waterbury, Connecticut (Only UG)',
    website: 'https://post.edu/',
  },
  {
    name: 'Academy of Art University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Francisco, California',
    website: 'www.academyart.edu',
  },
  {
    name: 'University of Silicon Valley',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Jose, California',
    website: 'https://usv.edu/',
  },
  {
    name: 'Full Sail University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Winter Park, Florida',
    website: 'www.fullsail.edu',
  },
  {
    name: 'Pacific Oaks College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Pasadena, California',
    website: 'https://www.pacificoaks.edu/',
  },
  {
    name: 'New York Film Academy',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'New York City',
    website: 'www.nyfa.edu',
  },
  {
    name: 'Upper Iowa University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Fayette, Iowa',
    website: 'www.uiu.edu',
  },
  {
    name: 'Oklahoma City University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Oklahoma City, Oklahoma',
    website: 'www.okcu.edu',
  },
  {
    name: '(INTO) Eckerd College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'St. Petersburg, Florida (Only UG)',
    website: 'https://www.intostudy.com/en/universities/eckerd-college',
  },
  {
    name: 'University of Science and Arts of Oklahoma',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Chickasha, Oklahoma',
    website: 'https://www.usao.edu/',
  },
  {
    name: 'Franklin College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Franklin, Indiana (Only UG)',
    website: 'https://franklincollege.edu/',
  },
  {
    name: 'Indiana Wesleyan University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Marion, Indiana (Only MS)',
    website: 'https://www.indwes.edu/',
  },
  {
    name: 'Webster University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'St. Louis, Missouri and San Antonio, Texas',
    website: 'https://webster.edu/',
  },
  {
    name: 'University of North Georgia',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Dahlonega, Georgia (Only UG)',
    website: 'https://ung.edu/',
  },
  {
    name: 'Truman State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Kirksville, Missouri',
    website: 'www.truman.edu/',
  },
  {
    name: 'Augustana University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Sioux Falls, South Dakota (Only select programs)',
    website: 'www.augie.edu/',
  },
  {
    name: 'Park University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Parkville, Missouri and Gilbert, Arizona',
    website: 'www.park.edu',
  },
  {
    name: 'The University of Findlay',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Findlay, Ohio',
    website: 'www.findlay.edu',
  },
  {
    name: 'Hult International Business School',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Boston, Massachusetts and San Francisco, California',
    website: 'www.hult.edu',
  },
  {
    name: 'Simmons University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Boston, Massachusetts',
    website: 'www.simmons.edu/',
  },
  {
    name: 'University of Mary Hardin-Baylor',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Belton, Texas',
    website: 'https://www.umhb.edu/',
  },
  {
    name: 'Lipscomb University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Nashville, Tennessee (Only select programs)',
    website: 'www.lipscomb.edu',
  },
  {
    name: 'Western Washington University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Bellingham, Washington',
    website: 'www.wwu.edu',
  },
  { name: 'Marist University', countrySlug: 'usa', countryName: 'USA', location: 'Poughkeepsie, New York', website: 'www.marist.edu' },
  {
    name: 'Spartan College of Aeronautics and Technology',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Tulsa, Oklahoma',
    website: 'https://www.spartan.edu/',
  },
  {
    name: 'Mississippi College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Clinton, Mississippi',
    website: 'www.mc.edu',
  },
  {
    name: 'Monroe College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Bronx, New York',
    website: 'www.monroecollege.edu',
  },
  {
    name: 'New England College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Henniker, New Hampshire',
    website: 'www.nec.edu',
  },
  {
    name: 'Berkeley College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'New Jersey and New York',
    website: 'https://berkeleycollege.edu/',
  },
  {
    name: 'Fisher College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Boston, Massachusetts',
    website: 'www.fisher.edu',
  },
  {
    name: 'Santa Monica College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Santa Monica, California',
    website: 'https://www.smc.edu/',
  },
  {
    name: 'Green River College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Auburn, Washington',
    website: 'www.greenriver.edu',
  },
  {
    name: 'Seattle Colleges',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Seattle, Washington',
    website: 'www.seattlecentral.edu',
  },
  {
    name: 'San Mateo Colleges of Silicon Valley',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Mateo County, California',
    website: 'https://www.smccd.edu/international/',
  },
  { name: 'Santa Ana College', countrySlug: 'usa', countryName: 'USA', location: 'Santa Ana, California', website: 'www.sac.edu' },
  {
    name: 'Santa Rosa Junior College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Santa Rosa, California',
    website: 'www.santarosa.edu/',
  },
  {
    name: 'The Contra Costa Community College District',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Contra Costa County, California',
    website: 'www.contracosta.edu/',
  },
  {
    name: 'Diablo Valley College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Pleasant Hill, California',
    website: 'https://www.dvc.edu/',
  },
  {
    name: 'Los Medanos College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Pittsburg, California',
    website: 'https://www.losmedanos.edu/',
  },
  {
    name: 'Summer Discovery',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'U.S.-based internships and junior programs',
    website: 'www.summerdiscovery.com',
  },
  {
    name: 'Shoreline Community College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Shoreline, Washington',
    website: 'https://www.shoreline.edu/',
  },
  {
    name: 'Foothill–De Anza Community College District',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Los Altos Hills, California',
    website: 'https://www.fhda.edu/',
  },
  {
    name: 'Finger Lakes Community College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Canandaigua, New York',
    website: 'https://www.flcc.edu/',
  },
  {
    name: 'Georgia State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Atlanta, Georgia (including ESL pathways)',
    website: 'www.gsu.edu/',
  },
  {
    name: 'Bellevue College',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Bellevue, Washington (including academic / pathway programs)',
    website: 'https://www.bellevuecollege.edu/',
  },
  {
    name: 'San Diego State University',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'San Diego, California (Global Campus)',
    website: 'https://globalcampus.sdsu.edu/',
  },
  {
    name: 'The American University of Greece',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Boston, Massachusetts (global online)',
    website: 'https://globalcampus.acg.edu/',
  },
  {
    name: 'North Broward Preparatory School',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Coconut Creek, Florida',
    website: 'https://www.nbps.org/',
  },
  {
    name: 'Windermere Preparatory Boarding School',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Windermere, Florida',
    website: 'https://www.windermereprep.com/',
  },
  {
    name: 'The Village Boarding School',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Houston, Texas',
    website: 'https://thevillageschool.com/',
  },
  {
    name: 'University of California, Los Angeles (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Los Angeles, California',
    website: 'https://www.summerdiscovery.com/campuses/ucla',
  },
  {
    name: 'University of California, Berkeley (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Berkeley, California',
    website: 'https://www.summerdiscovery.com/campuses/uc-berkeley',
  },
  {
    name: 'University of Texas at Austin (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Austin, Texas',
    website: 'https://www.summerdiscovery.com/campuses/university-of-texas-at-austin',
  },
  {
    name: 'Dartmouth College (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Hanover, New Hampshire',
    website: 'https://www.summerdiscovery.com/campuses/dartmouth',
  },
  {
    name: 'Georgetown University (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Washington, D.C.',
    website: 'https://www.summerdiscovery.com/campuses/georgetown-university',
  },
  {
    name: 'University of Pennsylvania (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Philadelphia, Pennsylvania',
    website: 'https://www.summerdiscovery.com/campuses/university-of-pennsylvania-school-of-art-and-science',
  },
  {
    name: 'University of Michigan (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Ann Arbor, Michigan',
    website: 'https://www.summerdiscovery.com/campuses/university-of-michigan',
  },
  {
    name: 'Vanderbilt University (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Nashville, Tennessee',
    website: 'https://www.summerdiscovery.com/',
  },
  {
    name: 'Yale University (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'New Haven, Connecticut',
    website: 'https://www.summerdiscovery.com/campuses/yale-university',
  },
  {
    name: 'Cornell University (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Ithaca, New York',
    website: 'https://www.summerdiscovery.com/campuses/cornell-university',
  },
  {
    name: 'IMG Academy Florida (Summer Programs)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Bradenton, Florida',
    website: 'https://www.summerdiscovery.com/campuses/img-academy',
  },
  {
    name: 'Online Research Programs for High School Students',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Online programs (global mentors)',
    website: 'https://ignitescholar.com/',
  },
  {
    name: 'Masters’ Union × Illinois Institute of Technology (Undergraduate Global)',
    countrySlug: 'usa',
    countryName: 'USA',
    location: 'Gurugram, India & Chicago, Illinois',
    website: 'https://mastersunion.org/ug-technology-and-business-management-global',
  },
];

/** Full UK list for the Universities page (143 total: pages 1–5 = 28 each, page 6 = 3; UK destination page shows the top 10 only). */
const ukDropdownUniversities: UniversityItem[] = [
  {
    name: 'University of Bristol',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bristol, England',
    website: 'www.bristol.ac.uk',
    logoSrc: '/universities/bristol.png',
  },
  {
    name: 'University of Birmingham',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Birmingham, England',
    website: 'www.birmingham.ac.uk',
  },
  {
    name: 'University of Glasgow',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Glasgow, Scotland',
    website: 'www.gla.ac.uk',
  },
  {
    name: 'University of Leeds',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leeds, England — Leeds Campus',
    website: 'www.leeds.ac.uk/',
  },
  {
    name: 'University of Southampton',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Southampton, England — Southampton and Winchester...',
    website: 'https://www.southampton.ac.uk/',
  },
  {
    name: 'The University of Sheffield',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Sheffield, England',
    website: 'www.sheffield.ac.uk/',
  },
  {
    name: 'Durham University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Durham, England',
    website: 'www.dur.ac.uk/',
  },
  {
    name: 'University of Nottingham',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Nottingham, England',
    website: 'www.nottingham.ac.uk/',
  },
  {
    name: 'Queen Mary University of London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.qmul.ac.uk',
  },
  {
    name: 'University of Bath',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bath, England — Claverton Down',
    website: 'https://www.bath.ac.uk/',
  },
  {
    name: 'Newcastle University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Newcastle upon Tyne, England',
    website: 'www.ncl.ac.uk',
  },
  {
    name: 'University of Liverpool',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Liverpool, England',
    website: 'www.liv.ac.uk',
  },
  {
    name: 'University of Exeter',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Exeter, England — Streatham, St. Luke\'s & Penryn Campus',
    website: 'www.exeter.ac.uk/',
  },
  {
    name: 'Lancaster University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Lancaster, England — Bailrigg Campus',
    website: 'www.lancaster.ac.uk/',
  },
  {
    name: 'University of York',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'York, England — York Campus',
    website: 'www.york.ac.uk/',
  },
  {
    name: 'Cardiff University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cardiff, Wales — Cathays Park, Heath Park',
    website: 'https://www.cardiff.ac.uk/',
  },
  {
    name: 'University of Reading',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Reading, England — Whiteknights, London Road...',
    website: 'https://www.reading.ac.uk/',
  },
  {
    name: 'Queen\'s University Belfast',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Belfast, Northern Ireland — Belfast, Northern Ireland',
    website: 'www.qub.ac.uk',
  },
  {
    name: 'Cranfield University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cranfield, England — Bedfordshire',
    website: 'www.cranfield.ac.uk',
  },
  {
    name: 'Loughborough University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Loughborough & London,... — Loughborough & London',
    website: 'https://www.lboro.ac.uk/',
  },
  {
    name: 'University of Strathclyde, Glasgow',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Glasgow, Scotland — Glasgow Campus',
    website: 'www.strath.ac.uk',
  },
  {
    name: 'University of Aberdeen',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Aberdeen, Scotland — Old Aberdeen and Foresterhill',
    website: 'www.abdn.ac.uk/',
  },
  {
    name: 'University of Surrey',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Guildford, England — Guildford, England',
    website: 'www.surrey.ac.uk',
  },
  {
    name: 'University of Sussex',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Brighton, England — Brighton, England',
    website: 'https://www.sussex.ac.uk/',
  },
  {
    name: 'Heriot Watt University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Edinburgh, Scotland — Edinburgh Campus',
    website: 'www.hw.ac.uk',
  },
  {
    name: 'Swansea University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Swansea, Wales — Singleton Park, Bay, Swansea, Wales',
    website: 'www.swansea.ac.uk',
  },
  {
    name: 'City St George\'s, University of London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — Clerkenwell (Northampton Square)...',
    website: 'https://www.citystgeorges.ac.uk/',
  },
  {
    name: 'University of Leicester',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leicester, England — Leicester',
    website: 'www.le.ac.uk',
  },
  {
    name: 'Oxford Brookes University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Oxford, England — Headington, Harcourt Hill Campus...',
    website: 'www.brookes.ac.uk',
  },
  {
    name: 'University of East Anglia',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Norwich, England — Norwich',
    website: 'www.uea.ac.uk/',
  },
  {
    name: 'Brunel University of London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — Uxbridge',
    website: 'www.brunel.ac.uk/',
  },
  {
    name: 'Aston University, Birmingham, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Birmingham, England — Birmingham and London',
    website: 'www.aston.ac.uk/',
  },
  {
    name: 'Aston University, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.aston.ac.uk/london/',
    applyOnly: true,
  },
  {
    name: 'University of Kent',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Canterbury, England — Canterbury & Medway',
    website: 'https://www.kent.ac.uk/',
  },
  {
    name: 'University of Dundee',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Dundee, Scotland — City, Ninewells, Kirkcaldy Campus',
    website: 'www.dundee.ac.uk',
  },
  {
    name: 'University of Essex',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Colchester, England — Colchester, Southend and Loughton',
    website: 'www.essex.ac.uk/about/colches...',
  },
  {
    name: 'Royal Holloway, University of London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Egham, England — Egham, Surrey',
    website: 'www.royalholloway.ac.uk/',
  },
  {
    name: 'SOAS University of London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — Bloomsbury, London',
    website: 'https://www.soas.ac.uk/',
  },
  {
    name: 'University of Bradford',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bradford, England — Bradford, West Yorkshire',
    website: 'www.bradford.ac.uk/',
  },
  {
    name: 'University of Stirling',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Stirling, Scotland — Stirling & London',
    website: 'www.stir.ac.uk',
  },
  {
    name: 'Anglia Ruskin University (a.r.u.)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cambridge & Chelmsford,... — Chelmsford, Cambridge, London,...',
    website: 'www.anglia.ac.uk/',
  },
  {
    name: 'University of Huddersfield',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Huddersfield, England — Huddersfield and London',
    website: 'www.hud.ac.uk',
  },
  {
    name: 'University of Huddersfield (London Campus)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://london.hud.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University of Hull',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Hull, England',
    website: 'https://www.hull.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University of Hull, London Campus, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London Campus, England — Hull, London, York',
    website: 'https://london.hull.ac.uk/',
  },
  {
    name: 'Kingston University, Kingston, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Kingston, England — London',
    website: 'www.kingston.ac.uk',
  },
  {
    name: 'Northumbria University, Newcastle upon Tyne &...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Newcastle upon Tyne &... — Newcastle upon Tyne & London',
    website: 'www.northumbria.ac.uk',
  },
  {
    name: 'Coventry University, Coventry & London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Coventry & London, England — Coventry, London and Scarborough',
    website: 'www.coventry.ac.uk',
  },
  {
    name: 'Bangor University, Bangor, Wales',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bangor, Wales — Bangor (The College on the hill)',
    website: 'www.bangor.ac.uk',
  },
  {
    name: 'Nottingham Trent University, Nottingham, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Nottingham, England — Nottingham City, Clifton, ...',
    website: 'www.ntu.ac.uk',
  },
  {
    name: 'Goldsmiths, University of London, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — London',
    website: 'https://www.gold.ac.uk/',
  },
  {
    name: 'University of Plymouth, Plymouth, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Plymouth, England — Plymouth, Truro, Exeter',
    website: 'www.plymouth.ac.uk',
  },
  {
    name: 'University of Portsmouth, Portsmouth & London,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Portsmouth & London,... — Portsmouth and London',
    website: 'www.port.ac.uk',
  },
  {
    name: 'Manchester Metropolitan University, Manchester,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Manchester,... — Manchester',
    website: 'www.mmu.ac.uk',
  },
  {
    name: 'University of Portsmouth London Pathway College',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London — London',
    website: 'https://www.londonpathwaycollege.com/',
    applyOnly: true,
  },
  {
    name: 'University of the West of England, Bristol, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bristol, England — Bristol',
    website: 'www.uwe.ac.uk/',
  },
  {
    name: 'University of the West of Scotland, Paisley, Scotland',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Paisley, Scotland — Paisley, Scotland, London, England',
    website: 'www.uws.ac.uk',
  },
  {
    name: 'University of the West of Scotland, London Campus,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London,... — London Campus',
    website: 'https://www.uwslondon.ac.uk/',
  },
  {
    name: 'Aberystwyth University, Aberystwyth, Wales',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Aberystwyth, Wales — Llanbadarn, Old College, Penglais,...',
    website: 'https://aber.ac.uk/en/',
  },
  {
    name: 'De Montfort University, Leicester & London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leicester & London, England — Leicester and London',
    website: 'www.dmu.ac.uk',
  },
  {
    name: 'Keele University, Keele, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Keele, England — Keele, Staffordshire',
    website: 'www.keele.ac.uk/',
  },
  {
    name: 'Middlesex University, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — London',
    website: 'www.mdx.ac.uk',
  },
  {
    name: '(On Campus) Royal Veterinary College,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London — London',
    website: 'www.oncampus.global/uk/cam...',
  },
  {
    name: 'University of Brighton, Brighton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Brighton, England — Brighton, England',
    website: 'www.brighton.ac.uk/index.aspx',
  },
  {
    name: 'University of Greenwich, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — London',
    website: 'www.gre.ac.uk',
  },
  {
    name: 'University of Lincoln, Lincoln, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Lincoln, England — Brayford Campus, Riseholme Park &...',
    website: 'https://www.lincoln.ac.uk/',
  },
  {
    name: 'Edinburgh Napier University, Edinburgh, Scotland',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Edinburgh, Scotland — Edinburgh',
    website: 'www.napier.ac.uk',
  },
  {
    name: 'London South Bank University, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.lsbu.ac.uk',
  },
  {
    name: 'University of Hertfordshire, Hatfield, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Hatfield, England — Hatfield, England',
    website: 'www.herts.ac.uk',
  },
  {
    name: 'University of Salford, Manchester, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Manchester, England — Peel Park, Frederick Road, and...',
    website: 'www.salford.ac.uk',
  },
  {
    name: 'Robert Gordon University, Aberdeen, Scotland',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Aberdeen, Scotland — Aberdeen, Scotland',
    website: 'https://www.rgu.ac.uk/',
  },
  {
    name: 'Birmingham City University, Birmingham, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Birmingham, England — Birmingham',
    website: 'www.bcu.ac.uk',
  },
  {
    name: 'Leeds Beckett University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leeds, England',
    website: 'www.leedsbeckett.ac.uk',
  },
  {
    name: 'University of Winchester',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Winchester, England',
    website: 'https://www.winchester.ac.uk/',
  },
  {
    name: 'London Metropolitan University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.londonmet.ac.uk/',
  },
  {
    name: 'Sheffield Hallam University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Sheffield, England',
    website: 'www.shu.ac.uk',
  },
  {
    name: 'University of Lancashire',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Preston, England',
    website: 'www.uclan.ac.uk',
  },
  {
    name: 'University of Roehampton',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.roehampton.ac.uk',
  },
  {
    name: 'University of East London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.uel.ac.uk',
  },
  {
    name: 'University of Wolverhampton',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Wolverhampton, England',
    website: 'www.wlv.ac.uk',
  },
  {
    name: 'Queen Margaret University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Edinburgh, Scotland',
    website: 'https://www.qmu.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'Canterbury Christ Church University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Canterbury, England',
    website: 'https://www.canterbury.ac.uk/',
  },
  {
    name: 'The University of Northampton',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Northampton, England',
    website: 'www.northampton.ac.uk',
  },
  {
    name: 'University of Derby',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Derby, England',
    website: 'https://www.derby.ac.uk/',
  },
  {
    name: 'Teesside University (Except Namakkal & Punjab),...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Middlesbrough, Darlington, London',
    website: 'www.tees.ac.uk',
  },
  {
    name: 'Cardiff Metropolitan University, Cardiff, Wales',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cardiff, Wales',
    website: 'www.cardiffmet.ac.uk',
  },
  {
    name: 'University of Bedfordshire, Luton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Luton, England — Luton, Bedford, Aylesbury',
    website: 'www.beds.ac.uk',
  },
  {
    name: 'University of Gloucestershire, Gloucester, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Gloucester, England — Cheltenham and Gloucester',
    website: 'www.glos.ac.uk/',
  },
  {
    name: 'University of West London, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England — Ealing Site, Brentford Site, Berkshire...',
    website: 'www.uwl.ac.uk/',
  },
  {
    name: 'University of South Wales (Except Punjab & Haryana),...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cardiff, Newport, Pontypridd — Cardiff, Newport, Pontypridd',
    website: 'www.southwales.ac.uk',
  },
  {
    name: 'University of Staffordshire, Stoke-on-Trent, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Stoke-on-Trent, England — Stoke-on-Trent, Stafford, London',
    website: 'www.staffs.ac.uk',
  },
  {
    name: 'University of Sunderland, Sunderland & London,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Sunderland & London,... — Sunderland & London',
    website: 'www.sunderland.ac.uk',
  },
  {
    name: 'University of Worcester, Worcester, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Worcester, England — St John, City, Lakeside, Henwick',
    website: 'https://www.worcester.ac.uk/',
  },
  {
    name: 'University of Chester, Chester, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Chester, England — Chester',
    website: 'www.chester.ac.uk',
  },
  {
    name: 'Abertay University, Dundee, Scotland',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Dundee, Scotland',
    website: 'https://www.abertay.ac.uk/',
  },
  {
    name: 'Bath Spa University, Bath and London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bath and London, England — Newton park, Lockbrook Campus...',
    website: 'https://www.bathspa.ac.uk/',
  },
  {
    name: 'The Glasgow School of Art, Glasgow, Scotland',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Glasgow, Scotland',
    website: 'https://www.gsa.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'Leeds Arts University, Leeds, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leeds, England — Leeds and Blenheim Walk',
    website: 'https://www.leeds-art.ac.uk/',
  },
  {
    name: 'Leeds Trinity University, Leeds, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Leeds, England — Leeds',
    website: 'https://www.leedstrinity.ac.uk/',
  },
  {
    name: 'Liverpool Hope University, Liverpool, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Liverpool, England — Hope Park, Creative, Aigburth Park',
    website: 'www.hope.ac.uk',
  },
  {
    name: 'BPP University (Except students from Andhra...)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'United Kingdom',
    website: 'www.bpp.com',
    applyOnly: true,
  },
  {
    name: 'Norwich University of Arts, Norwich, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Norwich, England — Norwich',
    website: 'https://www.nua.ac.uk/',
  },
  {
    name: 'St. Mary\'s University, Twickenham, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Twickenham, England — Twickenham, London',
    website: 'https://www.stmarys.ac.uk/',
  },
  {
    name: 'Lincoln Bishop University, Lincoln, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Lincoln, England',
    website: 'https://www.lincolnbishop.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University for the Creative Arts, Farnham, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Farnham, England — Farnham',
    website: 'www.uca.ac.uk',
  },
  {
    name: '(Study Group) Bellerbys College, Brighton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Brighton, England',
    website: 'www.bellerbys.com',
    applyOnly: true,
  },
  {
    name: 'University of Greater Manchester, Bolton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Bolton, England — Manchester',
    website: 'https://www.bolton.ac.uk/',
  },
  {
    name: 'University of Chichester, Chichester, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Chichester, England',
    website: 'https://www.chi.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University of Cumbria, Cumbria, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cumbria, England',
    website: 'https://www.cumbria.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University of Suffolk',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Suffolk, England',
    website: 'https://www.uos.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'University of Wales Trinity Saint David, London,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London,... — London, Birmingham and Swansea',
    website: 'https://www.uwtsd.ac.uk/',
  },
  {
    name: 'York St John University, York, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'York, England — York and London',
    website: 'www.yorksj.ac.uk/',
  },
  {
    name: 'Southampton Solent University, Southampton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Southampton, England',
    website: 'https://www.solent.ac.uk/',
  },
  {
    name: '(On Campus) University of Hull (UG & PG Transfer...)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'United Kingdom',
    website: 'www.oncampus.global/uk/cam...',
    applyOnly: true,
  },
  {
    name: 'University of Law, All Campuses, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'England',
    website: 'https://www.law.ac.uk/',
  },
  {
    name: 'Ravensbourne University London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.ravensbourne.ac.uk/',
  },
  {
    name: 'Regent\'s University London, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.regents.ac.uk',
  },
  {
    name: 'Glion Institute of Higher Education, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.glion.edu/',
  },
  {
    name: 'Wrexham University, Wrexham, Wales (Except...)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Wrexham, Wales',
    website: 'https://wrexham.ac.uk/',
    applyOnly: true,
  },
  {
    name: 'Arden University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'United Kingdom',
    website: 'https://arden.ac.uk/',
  },
  {
    name: 'Istituto Marangoni, Mumbai, India and London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Mumbai, India and London, England',
    website: 'https://www.istitutomarangoni...',
    applyOnly: true,
  },
  {
    name: 'Regent College London, Middlesex, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Middlesex, England',
    website: 'https://www.rcl.ac.uk/',
  },
  {
    name: 'University College Birmingham, Birmingham,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Birmingham, England',
    website: 'www.ucb.ac.uk/',
  },
  {
    name: 'BIMM University, Brighton, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Brighton, England',
    website: 'https://www.bimm.ac.uk/',
  },
  {
    name: 'Bloomsbury Institute, London',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.bil.ac.uk/',
  },
  {
    name: 'Hult International Business School, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.hult.edu',
  },
  {
    name: 'Cambridge School of Visual & Performing Arts (CSVPA),...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'United Kingdom',
    website: 'www.csvpa.com',
  },
  {
    name: 'Le Cordon Bleu, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.lcblondon.com',
  },
  {
    name: 'Istituto Marangoni, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.istitutomarangoni.com/en...',
  },
  {
    name: 'Health Sciences University, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.hsu.ac.uk',
    applyOnly: true,
  },
  {
    name: 'SP Jain London School of Management, London,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.spjain.ac.uk/',
  },
  {
    name: 'Arizona State University',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://asu-london.ac.uk/',
    applyOnly: true,
  },
  {
    name: '(On Campus) University of Reading (UG & PG Transfer...)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'United Kingdom',
    website: 'www.oncampus.global/uk/cam...',
    applyOnly: true,
  },
  {
    name: 'Online Business School, Coventry, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Coventry, England',
    website: 'https://www.onlinebusinesssch...',
    applyOnly: true,
  },
  {
    name: '(On Campus) Birkbeck, University of London (UG &...)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.oncampus.global/uk/cam...',
  },
  {
    name: 'QAHE- Ulster University, London, Birmingham, London &...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, Birmingham & United Kingdom',
    website: 'www.qahe.ulster.ac.uk',
  },
  {
    name: '(Study Group) Liverpool John Moores University, Liverpool...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Liverpool, England',
    website: 'https://www.ljmu.ac.uk/',
  },
  {
    name: '(OIEG) Health Sciences University, London, England',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'www.hsu.ac.uk/',
  },
  {
    name: 'University of Oxford, England (Summer Programs)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Oxford, England',
    website: 'https://www.summerdiscovery...',
    applyOnly: true,
  },
  {
    name: 'University of Cambridge, England (Summer Programs)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Cambridge, England',
    website: 'https://www.summerdiscovery...',
    applyOnly: true,
  },
  {
    name: 'King\'s Cornerstone International College,...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'India, Australia, USA, UK',
    website: 'https://www.cornerstone.edu.in/',
    applyOnly: true,
  },
  {
    name: 'GLS University, Ahmedabad, India and Leeds Beckett...',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'Ahmedabad, India and United Kingdom',
    website: 'https://www.glsuniversity.ac.in/',
    applyOnly: true,
  },
  {
    name: 'Nuova Accademia di Belle Arti (NABA)',
    countrySlug: 'uk',
    countryName: 'United Kingdom',
    location: 'London, England',
    website: 'https://www.naba.it/en/about-...',
    applyOnly: true,
  },
];

/** Full Canada list for the Universities page dropdown (replaces generic destination entries). */
const canadaDropdownUniversities: UniversityItem[] = [
  {
    name: 'The University of British Columbia, Okanagan',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Kelowna, British Columbia',
    website: 'https://ok.ubc.ca/',
    ranking: 'Popular',
  },
  {
    name: 'University of Alberta',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta',
    website: 'https://www.ualberta.ca',
    ranking: 'Only UG',
  },
  {
    name: 'University of Waterloo',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Waterloo, Ontario',
    website: 'https://uwaterloo.ca',
    ranking: 'Popular',
  },
  {
    name: "Queen's University",
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Kingston, Ontario',
    website: 'https://www.queensu.ca',
    ranking: 'Only UG',
  },
  {
    name: 'University of Calgary Continuing Education',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Calgary, Alberta',
    website: 'https://conted.ucalgary.ca',
  },
  {
    name: 'University of Ottawa',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Ottawa, Ontario',
    website: 'https://www.uottawa.ca',
  },
  {
    name: 'Dalhousie University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Halifax, Nova Scotia',
    website: 'https://www.dal.ca',
  },
  {
    name: 'York University, School of Continuing Education',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario',
    website: 'https://www.continue.yorku.ca',
  },
  {
    name: 'University of Victoria in Partnership with Kaplan',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Victoria, British Columbia',
    website: 'https://www.uvic.ca',
  },
  {
    name: 'University of Guelph, Guelph and Ridgetown',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Guelph, Ontario',
    website: 'https://www.uoguelph.ca',
  },
  {
    name: 'University of Windsor',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Windsor, Ontario',
    website: 'https://www.uwindsor.ca',
  },
  {
    name: 'University of New Brunswick',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Fredericton & Saint John, New Brunswick',
    website: 'https://www.unb.ca',
  },
  {
    name: 'University of Manitoba',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Winnipeg, Manitoba',
    website: 'https://www.umanitoba.ca',
  },
  {
    name: 'Memorial University of Newfoundland',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: "St. John's, Newfoundland and Labrador",
    website: 'https://www.mun.ca',
  },
  {
    name: 'Toronto Metropolitan University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario',
    website: 'https://www.torontomu.ca',
    applyOnly: true,
  },
  {
    name: 'Memorial University of Newfoundland, Grenfell Campus',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Corner Brook, Newfoundland and Labrador',
    website: 'https://www.grenfell.mun.ca',
    applyOnly: true,
  },
  {
    name: 'Carleton University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Ottawa, Ontario',
    website: 'https://www.carleton.ca',
  },
  {
    name: 'University of Regina',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Regina, Saskatchewan',
    website: 'https://www.uregina.ca',
  },
  {
    name: 'Brock University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'St. Catharines, Ontario',
    website: 'https://www.brocku.ca',
  },
  {
    name: 'Wilfrid Laurier University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Waterloo, Ontario',
    website: 'https://www.wlu.ca',
    applyOnly: true,
  },
  {
    name: 'University of Lethbridge',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Lethbridge, Alberta',
    website: 'https://www.uleth.ca',
  },
  {
    name: 'Lakehead University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Thunder Bay, Ontario',
    website: 'https://www.lakeheadu.ca',
  },
  {
    name: 'University of Winnipeg',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Winnipeg, Manitoba',
    website: 'https://www.uwinnipeg.ca',
  },
  {
    name: 'University of Prince Edward Island',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Charlottetown, Prince Edward Island',
    website: 'https://www.upei.ca',
  },
  {
    name: 'Acadia University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Wolfville, Nova Scotia',
    website: 'https://www.acadiau.ca',
    ranking: 'Only UG',
  },
  {
    name: 'St. Francis Xavier University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Antigonish, Nova Scotia',
    website: 'https://www.stfx.ca',
  },
  {
    name: 'University of Northern British Columbia',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Prince George, British Columbia',
    website: 'https://www.unbc.ca',
  },
  {
    name: 'Laurentian University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Sudbury, Ontario',
    website: 'https://www.laurentian.ca',
    applyOnly: true,
  },
  {
    name: 'Thompson Rivers University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Kamloops, British Columbia',
    website: 'https://www.tru.ca',
  },
  {
    name: 'Ontario Tech University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Oshawa & North Oshawa, Ontario',
    website: 'https://www.ontariotechu.ca',
  },
  {
    name: 'Mount Saint Vincent University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Halifax, Nova Scotia',
    website: 'https://www.msvu.ca',
  },
  {
    name: 'Trent University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Peterborough & Oshawa, Ontario',
    website: 'https://www.trentu.ca',
  },
  {
    name: 'Trinity Western University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Langley & Richmond, British Columbia',
    website: 'https://www.twu.ca',
  },
  {
    name: 'Royal Roads University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Colwood & Langford, British Columbia',
    website: 'https://www.royalroads.ca',
  },
  {
    name: 'Fairleigh Dickinson University, Vancouver Campus',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.fdu.edu/vancouver',
  },
  {
    name: 'University of Alberta in Partnership with Kaplan',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta',
    website: 'https://www.ualberta.ca',
    applyOnly: true,
  },
  {
    name: 'Simon Fraser University through Fraser International College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Burnaby, British Columbia',
    website: 'https://www.fraseric.ca',
    applyOnly: true,
  },
  {
    name: 'Western University through Western International College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'London, Ontario',
    website: 'https://www.westernic.ca',
    applyOnly: true,
  },
  {
    name: 'Wilfrid Laurier University through Wilfrid Laurier International College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Brantford, Ontario',
    website: 'https://www.laurieric.ca',
    applyOnly: true,
  },
  {
    name: 'University of Manitoba through International College of Manitoba',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Winnipeg, Manitoba',
    website: 'https://www.icmanitoba.ca',
    applyOnly: true,
  },
  {
    name: 'University of Lethbridge through ULethbridge International College Calgary',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Calgary, Alberta',
    website: 'https://www.uicc.ca',
    applyOnly: true,
  },
  {
    name: 'Toronto Metropolitan University through Toronto Metropolitan University International College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario',
    website: 'https://www.torontomuic.ca',
  },
  {
    name: 'Vancouver Island University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Nanaimo, British Columbia',
    website: 'https://www.viu.ca',
  },
  {
    name: 'St. Thomas University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Fredericton, New Brunswick',
    website: 'https://www.stu.ca',
    ranking: 'Only UG',
  },
  {
    name: 'University Canada West',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver & West Pender, British Columbia',
    website: 'https://www.ucanwest.ca',
  },
  {
    name: 'Nipissing University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'North Bay, Ontario',
    website: 'https://www.nipissingu.ca',
  },
  {
    name: 'Adler University, Canada',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.adler.edu/campuses',
  },
  {
    name: "King's University College at Western University",
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'London, Ontario',
    website: 'https://www.kings.uwo.ca',
  },
  {
    name: 'Huron University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'London, Ontario',
    website: 'https://huronu.ca',
    applyOnly: true,
  },
  {
    name: 'Cape Breton University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Sydney, Nova Scotia',
    website: 'https://www.cbu.ca',
  },
  {
    name: 'Capilano University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'North Vancouver & Squamish, British Columbia',
    website: 'https://www.capilanou.ca',
  },
  {
    name: 'Kwantlen Polytechnic University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Surrey, Richmond, Langley & Civic Plaza, British Columbia',
    website: 'https://www.kpu.ca',
  },
  {
    name: 'University of the Fraser Valley',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Abbotsford & Chilliwack, British Columbia',
    website: 'https://www.ufv.ca',
  },
  {
    name: 'Mount Allison University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Sackville, New Brunswick',
    website: 'https://www.mta.ca',
  },
  {
    name: 'MacEwan University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta (City Centre & all campuses)',
    website: 'https://www.macewan.ca',
    ranking: 'Only UG',
  },
  {
    name: 'University of Niagara Falls Canada',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Niagara Falls, Ontario',
    website: 'https://www.unfc.ca',
  },
  {
    name: 'Concordia University of Edmonton',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta',
    website: 'https://concordia.ab.ca',
    applyOnly: true,
  },
  {
    name: 'City University in Canada',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Calgary & Edmonton, Alberta',
    website: 'https://www.cityuniversity.ca',
    applyOnly: true,
  },
  {
    name: 'Crandall University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Moncton, New Brunswick',
    website: 'https://www.crandallu.ca',
  },
  {
    name: 'Providence University College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Otterburne, Manitoba',
    website: 'https://www.prov.ca',
  },
  {
    name: 'Niagara University in Ontario',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vaughan, Ontario',
    website: 'https://www.niagarau.ca',
    ranking: 'Only PG',
  },
  {
    name: 'International Business University',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario',
    website: 'https://www.ibu.ca',
    applyOnly: true,
  },
  {
    name: 'Seneca Polytechnic',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'King, Seneca, York & Newnham campuses, Ontario',
    website: 'https://www.senecapolytechnic.ca',
  },
  {
    name: 'Humber Polytechnic',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario (Lakeshore, International Graduate School & more)',
    website: 'https://www.humber.ca',
  },
  {
    name: 'George Brown Polytechnic',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Toronto, Ontario',
    website: 'https://www.georgebrown.ca',
  },
  {
    name: 'Algonquin College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Ottawa, Ontario',
    website: 'https://www.algonquincollege.com',
    applyOnly: true,
  },
  {
    name: 'Sheridan College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Oakville, Ontario',
    website: 'https://www.sheridancollege.ca',
  },
  {
    name: 'Douglas College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'New Westminster & Coquitlam, British Columbia',
    website: 'https://www.douglascollege.ca',
  },
  {
    name: 'Southern Alberta Institute of Technology',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Calgary, Alberta',
    website: 'https://www.sait.ca',
  },
  {
    name: 'Northern Alberta Institute of Technology',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta',
    website: 'https://www.nait.ca',
  },
  {
    name: 'British Columbia Institute of Technology',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Burnaby & Downtown Vancouver, British Columbia',
    website: 'https://www.bcit.ca',
  },
  {
    name: 'Saskatchewan Polytechnic',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Saskatoon, Regina, Moose Jaw & Prince Albert, Saskatchewan',
    website: 'https://www.saskpolytech.ca',
  },
  {
    name: 'Bow Valley College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Calgary, Alberta',
    website: 'https://www.bowvalleycollege.ca',
  },
  {
    name: 'Confederation College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Thunder Bay, Ontario',
    website: 'https://www.confederationcollege.ca',
  },
  {
    name: 'Conestoga College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Kitchener, Ontario',
    website: 'https://www.conestogac.on.ca',
  },
  {
    name: 'Fanshawe College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'London, Ontario (London Downtown & regional campuses)',
    website: 'https://www.fanshawec.ca',
  },
  {
    name: 'Lambton College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Sarnia, Ontario',
    website: 'https://www.lambtoncollege.ca',
  },
  {
    name: 'Niagara College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Welland & Niagara, Ontario',
    website: 'https://www.niagaracollege.ca',
  },
  {
    name: 'Durham College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Oshawa, Ontario',
    website: 'https://www.durhamcollege.ca',
  },
  {
    name: 'Fleming College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Lindsay & Haliburton, Ontario',
    website: 'https://www.flemingcollege.ca',
  },
  {
    name: 'Langara College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.langara.ca',
  },
  {
    name: 'Georgian College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Barrie, Midland & regional campuses, Ontario',
    website: 'https://www.georgiancollege.ca',
  },
  {
    name: 'Red Deer Polytechnic',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Red Deer, Alberta',
    website: 'https://rdpolytech.ca',
    applyOnly: true,
  },
  {
    name: 'Cambrian College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Sudbury, Ontario',
    website: 'https://www.cambriancollege.ca',
  },
  {
    name: 'Vancouver Community College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.vcc.ca',
  },
  {
    name: 'St. Lawrence College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Kingston, Cornwall & Brockville, Ontario',
    website: 'https://www.stlawrencecollege.ca',
  },
  {
    name: 'NorQuest College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Edmonton, Alberta',
    website: 'https://www.norquest.ca',
  },
  {
    name: 'St. Clair College of Applied Arts & Technology',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Windsor & Chatham, Ontario',
    website: 'https://www.stclaircollege.ca',
  },
  {
    name: 'Confederation College — online application',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Thunder Bay, Ontario',
    website: 'https://www.confederationcollege.ca',
    applyOnly: true,
  },
  {
    name: 'Lakeland College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Lloydminster & Vermilion, Alberta',
    website: 'https://www.lakelandcollege.ca',
  },
  {
    name: 'College of New Caledonia',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Prince George, British Columbia',
    website: 'https://www.cnc.bc.ca',
  },
  {
    name: 'LaSalle College Vancouver',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.lasallecollegevancouver.com',
  },
  {
    name: 'LaSalle College Montréal',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Montréal, Québec',
    website: 'https://www.lasallecollege.com',
    applyOnly: true,
  },
  {
    name: 'College of the Rockies',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Cranbrook, Golden, Creston & Fernie, British Columbia',
    website: 'https://www.cotr.bc.ca',
  },
  {
    name: 'Northern Lights College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Dawson Creek, British Columbia',
    website: 'https://www.nlc.bc.ca',
  },
  {
    name: 'Booth University College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Winnipeg, Manitoba',
    website: 'https://www.boothuc.ca',
  },
  {
    name: 'Selkirk College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Castlegar, British Columbia',
    website: 'https://www.selkirk.ca',
  },
  {
    name: 'Northern College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Timmins, Ontario',
    website: 'https://www.northerncollege.ca',
  },
  {
    name: 'Assiniboine College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Brandon, Winnipeg & Dauphin, Manitoba',
    website: 'https://www.assiniboine.net',
  },
  {
    name: 'Keyano College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Fort McMurray, Alberta',
    website: 'https://www.keyano.ca',
  },
  {
    name: 'Canadore College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'North Bay, Ontario (Aviation & applied programs)',
    website: 'https://www.canadorecollege.ca',
    ranking: 'Regional eligibility applies',
  },
  {
    name: 'North Island College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Comox Valley, Campbell River & Port Alberni, British Columbia',
    website: 'https://www.nic.bc.ca',
  },
  {
    name: 'Olds College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Olds, Alberta',
    website: 'https://www.oldscollege.ca',
  },
  {
    name: 'Justice Institute of British Columbia',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Maple Ridge, Pitt Meadows & New Westminster, British Columbia',
    website: 'https://www.jibc.ca',
  },
  {
    name: 'Columbia College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.columbiacollege.ca',
  },
  {
    name: 'Medicine Hat College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Medicine Hat, Alberta',
    website: 'https://www.mhc.ab.ca',
  },
  {
    name: 'Great Plains College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Warman & Swift Current, Saskatchewan',
    website: 'https://www.greatplainscollege.ca',
  },
  {
    name: 'North West College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'North Battleford, Saskatchewan',
    website: 'https://www.northwestcollege.ca',
  },
  {
    name: 'Suncrest College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Yorkton & regional campuses, Saskatchewan',
    website: 'https://www.suncrestcollege.ca',
  },
  {
    name: 'Acsenda School of Management',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.acsenda.com',
  },
  {
    name: 'Alexander College',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.alexandercollege.ca',
  },
  {
    name: 'Vancouver Film School',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Vancouver, British Columbia',
    website: 'https://www.vfs.edu',
  },
  {
    name: 'Luther College High School',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Regina, Saskatchewan',
    website: 'https://www.luthercollege.edu/highschool',
  },
  {
    name: 'GLS University, Ahmedabad, India and Seneca Polytechnic, Toronto',
    countrySlug: 'canada',
    countryName: 'Canada',
    location: 'Ahmedabad, India & Toronto, Ontario (pathway partnership)',
    website: 'https://www.glsuniversity.ac.in',
    applyOnly: true,
  },
];

function toUniversityItem(university: unknown, countrySlug: string, countryName: string): UniversityItem {
  if (typeof university === 'string') {
    return { name: university, countrySlug, countryName };
  }

  if (typeof university === 'object' && university !== null && 'name' in university) {
    const u = university as {
      name?: unknown;
      ranking?: unknown;
      location?: unknown;
      website?: unknown;
      applyOnly?: unknown;
    };
    const maybeName = u.name;
    const maybeRanking = u.ranking;
    const maybeLocation = u.location;
    const maybeWebsite = u.website;
    const maybeApplyOnly = u.applyOnly;
    return {
      name: typeof maybeName === 'string' ? maybeName : 'University',
      ranking: typeof maybeRanking === 'string' ? maybeRanking : undefined,
      countrySlug,
      countryName,
      location: typeof maybeLocation === 'string' ? maybeLocation : undefined,
      website: typeof maybeWebsite === 'string' ? maybeWebsite : undefined,
      logoSrc: undefined,
      applyOnly: maybeApplyOnly === true ? true : undefined,
    };
  }

  return { name: 'University', countrySlug, countryName };
}

function getUniversitiesForCountry(slug: string, countryNameFallback: string): UniversityItem[] {
  if (slug === 'usa') return usaDropdownUniversities;
  if (slug === 'canada') return canadaDropdownUniversities;
  if (slug === 'uk') return ukDropdownUniversities;
  const country = universityCountries.find((c) => c.slug === slug);
  return (country?.universities ?? []).map((university) =>
    toUniversityItem(university, slug, country?.name ?? countryNameFallback)
  );
}

/** Compact page list with ellipses (e.g. 1 … 18 19 20 … 39) so the bar stays one short row. */
function getPaginationItems(currentPage: number, totalPages: number, delta = 2): Array<number | 'ellipsis'> {
  if (totalPages <= 0) return [];
  if (totalPages === 1) return [1];

  const range: number[] = [];
  for (let i = 1; i <= totalPages; i += 1) {
    if (
      i === 1 ||
      i === totalPages ||
      (i >= currentPage - delta && i <= currentPage + delta)
    ) {
      range.push(i);
    }
  }

  const withEllipsis: Array<number | 'ellipsis'> = [];
  let prev: number | undefined;
  for (const i of range) {
    if (prev !== undefined) {
      if (i - prev === 2) {
        withEllipsis.push(prev + 1);
      } else if (i - prev !== 1) {
        withEllipsis.push('ellipsis');
      }
    }
    withEllipsis.push(i);
    prev = i;
  }
  return withEllipsis;
}

export default function Universities() {
  const [searchParams, setSearchParams] = useSearchParams();
  const queryCountry = searchParams.get('country') ?? '';
  const initialCountry =
    queryCountry === allCountriesValue || universityCountries.some((country) => country.slug === queryCountry)
      ? queryCountry
      : defaultCountrySlug;

  const [selectedCountrySlug, setSelectedCountrySlug] = useState(initialCountry);
  /** Canada (and all countries) paginate at 28 universities per page. */
  const pageSize = 28;
  const [searchValue, setSearchValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    setSelectedCountrySlug(initialCountry);
  }, [initialCountry]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCountrySlug, searchValue]);

  const selectedCountry =
    universityCountries.find((country) => country.slug === selectedCountrySlug) ??
    universityCountries.find((country) => country.slug === defaultCountrySlug);

  const universityList = useMemo(() => {
    const sourceUniversities =
      selectedCountrySlug === allCountriesValue
        ? universityCountries.flatMap((country) => getUniversitiesForCountry(country.slug, country.name))
        : getUniversitiesForCountry(selectedCountrySlug, selectedCountry?.name ?? 'Country');

    return sourceUniversities.filter((university) =>
      university.name.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [searchValue, selectedCountry, selectedCountrySlug]);

  const totalPages = Math.max(1, Math.ceil(universityList.length / pageSize));
  const paginatedUniversities = universityList.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const showPagination = universityList.length > 0 && totalPages > 1;

  const handleCountryChange = (countrySlug: string) => {
    setSelectedCountrySlug(countrySlug);
    setSearchParams({ country: countrySlug });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="relative bg-hero-gradient pt-16 pb-24 md:pt-20 md:pb-28">
          <div className="container-custom relative z-10 text-center text-white">
            <p className="text-sm text-white/80">
              <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">•</span> Universities
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
              List of Top Universities in {selectedCountrySlug === allCountriesValue ? 'All Countries' : selectedCountry?.name ?? 'USA'}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-white/85 md:text-lg">
              Choose a university that fuels your passion and purpose and that quenches your academic and career pursuits.
            </p>
            <Button className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link to="/book-counseling">Talk to an Expert</Link>
            </Button>
          </div>
        </section>

        <section className="relative z-20 -mt-8 pb-16 md:-mt-10 md:pb-24">
          <div className="container-custom">
            <div className="mx-auto max-w-xl rounded-2xl border border-border bg-card p-5 shadow-lg md:p-6">
              <h2 className="text-center text-2xl font-semibold text-foreground">Select Country</h2>
              <select
                value={selectedCountrySlug}
                onChange={(event) => handleCountryChange(event.target.value)}
                className="mt-4 h-12 w-full rounded-md border border-input bg-background px-3 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value={allCountriesValue}>All</option>
                {universityCountries.map((country) => (
                  <option key={country.slug} value={country.slug}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-sm text-muted-foreground">
                Showing Results in{' '}
                <span className="font-semibold text-foreground">
                  {selectedCountrySlug === allCountriesValue ? 'All Countries' : selectedCountry?.name}
                </span>
              </p>
              <Input
                value={searchValue}
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search Universities"
                className="w-full md:w-[320px]"
              />
            </div>

            <div className="mt-6 grid auto-rows-fr grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
              {paginatedUniversities.map((university) => {
                const websiteForDisplay =
                  university.website ?? featuredUniversityMeta[university.name]?.website ?? undefined;
                const displayWebsiteRaw = websiteForDisplay ?? university.ranking;
                const displayWebsite =
                  typeof displayWebsiteRaw === 'string' ? formatWebsiteForCard(displayWebsiteRaw) : undefined;
                const showTag =
                  Boolean(university.ranking && websiteForDisplay) &&
                  (selectedCountrySlug !== 'canada' || currentPage > 1) &&
                  !(university.countrySlug === 'australia' && university.ranking === 'Popular') &&
                  !(university.countrySlug === 'sweden' && university.ranking === 'Public University');

                return (
                  <article
                    key={`${university.countrySlug}-${university.name}`}
                    className="flex h-full min-h-0 flex-col rounded-2xl border border-border bg-card p-4 shadow-sm"
                  >
                    <div className="flex h-20 shrink-0 items-center justify-center rounded-xl bg-background px-2">
                      {featuredUniversityMeta[university.name]?.logoSrc || university.logoSrc ? (
                        <img
                          src={university.logoSrc ?? featuredUniversityMeta[university.name]?.logoSrc}
                          alt={`${university.name} logo`}
                          className="h-14 max-h-full w-full object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <p className="line-clamp-3 w-full px-1 text-center text-xs font-semibold leading-snug text-foreground sm:text-[13px]">
                          {university.name}
                        </p>
                      )}
                    </div>

                    <div className="mt-4 flex min-h-0 flex-1 flex-col border-t border-border pt-3">
                      <div className="flex flex-1 flex-col gap-1.5">
                        <h3 className="line-clamp-3 text-base font-semibold leading-snug text-foreground">
                          {featuredUniversityMeta[university.name]?.displayName ?? university.name}
                        </h3>
                        {showTag ? (
                          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
                            {university.ranking}
                          </p>
                        ) : null}
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          {university.location ?? featuredUniversityMeta[university.name]?.location ?? university.countryName}
                        </p>
                        {displayWebsite &&
                          (websiteForDisplay ? (
                            <span
                              className="line-clamp-2 break-all cursor-default text-sm font-medium leading-snug text-foreground"
                              aria-label={`Website (display only): ${displayWebsite}`}
                            >
                              {displayWebsite}
                            </span>
                          ) : (
                            <p className="line-clamp-2 break-all text-sm font-medium leading-snug text-foreground">
                              {displayWebsite}
                            </p>
                          ))}
                      </div>

                      <div className="mt-auto shrink-0 pt-4">
                        {university.applyOnly ? (
                          <Button asChild className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                            <Link to="/apply">Apply Now</Link>
                          </Button>
                        ) : (
                          <div className="flex gap-2">
                            <Button
                              asChild
                              variant="outline"
                              className="flex-1 border-primary/30 text-primary hover:bg-primary/5"
                            >
                              <Link to={`/destinations/${university.countrySlug}`}>Know More</Link>
                            </Button>
                            <Button asChild className="flex-1 bg-accent text-accent-foreground hover:bg-accent/90">
                              <Link to="/apply">Apply Now</Link>
                            </Button>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {showPagination && (
              <div className="mt-8 flex flex-col items-center gap-3">
                <p className="text-sm text-muted-foreground">
                  Page <span className="font-semibold text-foreground">{currentPage}</span> of{' '}
                  <span className="font-semibold text-foreground">{totalPages}</span>
                </p>
                <nav
                  className="flex max-w-full flex-wrap items-center justify-center gap-1 sm:gap-2"
                  aria-label="Pagination"
                >
                  <button
                    type="button"
                    className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-white px-2 text-primary disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  {getPaginationItems(currentPage, totalPages).map((item, idx) =>
                    item === 'ellipsis' ? (
                      <span
                        key={`ellipsis-${idx}`}
                        className="flex h-9 min-w-8 items-center justify-center px-1 text-sm text-muted-foreground select-none"
                        aria-hidden
                      >
                        …
                      </span>
                    ) : (
                      <button
                        key={item}
                        type="button"
                        className={`flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border px-2 text-sm font-medium ${
                          item === currentPage
                            ? 'border-primary bg-primary text-white'
                            : 'border-primary/40 bg-white text-primary'
                        }`}
                        onClick={() => setCurrentPage(item)}
                        aria-label={`Page ${item}`}
                        aria-current={item === currentPage ? 'page' : undefined}
                      >
                        {item}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    className="flex h-9 min-w-9 shrink-0 items-center justify-center rounded-full border border-primary/40 bg-white px-2 text-primary disabled:cursor-not-allowed disabled:opacity-40"
                    onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </nav>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
