import { hairstylistCourse as courseEn } from './hairstylistCourse';
import { hairstylistCourseFr } from './hairstylistCourse.fr';
import hairstylistCourseRU from './hairstylistCourse.ru';
import plumberCourseData from './plumberCourse';
import { getQuestions as getPracticeQuestions } from '../../../server/scripts/practiceQuestions';
import plumberCourseDataFR from './plumberCourse.fr';
import plumberCourseDataRU from './plumberCourse.ru';
import carpenterCourseData from './carpenterCourse';
import electricianCourseData from './constructionElectrician';
import electricianCourseDataFR from './constructionElectrician.fr';
import hvacCourse from './hvacCourse';
import welderCourseData from './welderCourse';
import autoservtechCourseData from './autoservtechCourse';
import cookCourseData from './cookCourse';
import steamfitterCourseData from './steamfitterCourse';
import machinistCourse from './machinistCourse';

const coursesByLang = {
  en: {
    'hairstylist-332a': courseEn,
    'plumber-306a': plumberCourseData,
    'autoservtech-310s': autoservtechCourseData,
    'carpenter-403a': carpenterCourseData,
    'construction-electrician-309a': electricianCourseData,
    'refrigeration-air-conditioning-mechanic-313a': hvacCourse,
    'welder-456a': welderCourseData,
    'cook-415a': cookCourseData,
    'steamfitter-307a': steamfitterCourseData,
    'machinist-429a': machinistCourse,
  },
  fr: {
    'hairstylist-332a': hairstylistCourseFr,
    'plumber-306a': plumberCourseDataFR,
    'autoservtech-310s': autoservtechCourseData,
    'carpenter-403a': carpenterCourseData,
    'construction-electrician-309a': electricianCourseDataFR,
    'refrigeration-air-conditioning-mechanic-313a': hvacCourse,
    'welder-456a': welderCourseData,
    'cook-415a': cookCourseData,
    'steamfitter-307a': steamfitterCourseData,
    'machinist-429a': machinistCourse,
  },
  ru: {
    'hairstylist-332a': hairstylistCourseRU,
    'plumber-306a': plumberCourseDataRU,
    'autoservtech-310s': autoservtechCourseData,
    'carpenter-403a': carpenterCourseData,
    'construction-electrician-309a': electricianCourseData,
    'refrigeration-air-conditioning-mechanic-313a': hvacCourse,
    'welder-456a': welderCourseData,
    'cook-415a': cookCourseData,
    'steamfitter-307a': steamfitterCourseData,
  },
};

/** All course slugs available for purchase (single source of truth) */
export const COURSE_SLUGS = ['hairstylist-332a', 'plumber-306a', 'autoservtech-310s', 'carpenter-403a', 'construction-electrician-309a', 'refrigeration-air-conditioning-mechanic-313a', 'welder-456a', 'cook-415a', 'steamfitter-307a', 'machinist-429a'];

/**
 * Get course data for a given slug and language.
 * Uses base language code (e.g. 'en' from 'en-US'). Falls back to English if not available.
 */
export function getCourse(slug, lang = 'en') {
  const baseLang = (lang && String(lang).split('-')[0]) || 'en';
  const langCourses = coursesByLang[baseLang] || coursesByLang.en;
  const course = langCourses[slug] || coursesByLang.en[slug] || null;

  if (course && getPracticeQuestions) {
    course.questions = getPracticeQuestions();
  }

  return course;
}

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'fr', label: 'Français' },
  { code: 'ru', label: 'Русский' },
];
