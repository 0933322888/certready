import { describe, expect, it } from 'vitest';
import {
  generatePlanItems,
  groupChaptersByPeriod,
  daysBetween,
  parseExamDate,
  withChapterData,
} from '../utils/studyPlanGenerator.js';
import {
  STUDY_PLAN_CHAPTERS,
  STUDY_PLAN_COURSE_SLUGS,
  getStudyPlanChapters,
} from '../config/studyPlanChapters.js';

const NOW = new Date(2026, 0, 1); // 1 Jan 2026, local

function iso(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function chaptersFor(slug) {
  return (STUDY_PLAN_CHAPTERS[slug] || []).map((c) => ({ id: c.id, title: c.title }));
}

describe('study plan chapter config', () => {
  it('covers every course slug with a non-empty chapter list', () => {
    expect(STUDY_PLAN_COURSE_SLUGS.length).toBeGreaterThan(0);
    STUDY_PLAN_COURSE_SLUGS.forEach((slug) => {
      expect(STUDY_PLAN_CHAPTERS[slug].length, slug).toBeGreaterThan(0);
      STUDY_PLAN_CHAPTERS[slug].forEach((chapter) => {
        expect(chapter.id, `${slug} id`).toBeTruthy();
        expect(chapter.title, `${slug} title`).toBeTruthy();
      });
    });
  });

  it('resolves chapters by slug and returns null for unknown courses', () => {
    expect(getStudyPlanChapters('carpenter-403a').length).toBe(17);
    expect(getStudyPlanChapters('not-a-course')).toBeNull();
  });
});

describe('groupChaptersByPeriod', () => {
  it('assigns every chapter to exactly one period, in order', () => {
    const chapters = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }, { id: 'c', title: 'C' }];
    const groups = groupChaptersByPeriod(chapters, 2);

    const flat = groups.flat().map((c) => c.id);
    expect(flat).toEqual(['a', 'b', 'c']);
  });

  it('keeps all chapters when there are more periods than chapters', () => {
    const chapters = [{ id: 'a', title: 'A' }, { id: 'b', title: 'B' }];
    const groups = groupChaptersByPeriod(chapters, 5);

    expect(groups).toHaveLength(5);
    expect(groups.flat()).toHaveLength(2);
  });
});

describe('generatePlanItems', () => {
  it('schedules every chapter exactly once in a weekly plan', () => {
    const chapters = chaptersFor('carpenter-403a');
    const examDate = iso(new Date(2026, 5, 1)); // ~5 months out
    const items = generatePlanItems(examDate, chapters, 'weekly', NOW);

    const scheduled = items.flatMap((i) => i.chapterIds);
    expect(scheduled).toHaveLength(chapters.length);
    expect(new Set(scheduled).size).toBe(chapters.length);
    expect(scheduled).toEqual(chapters.map((c) => c.id));
  });

  it('schedules every chapter exactly once in a daily plan', () => {
    const chapters = chaptersFor('welder-456a');
    const examDate = iso(new Date(2026, 0, 15)); // 14 days out -> daily
    const items = generatePlanItems(examDate, chapters, 'daily', NOW);

    expect(items.every((i) => i.periodType === 'day')).toBe(true);
    const scheduled = items.flatMap((i) => i.chapterIds);
    expect(scheduled).toHaveLength(chapters.length);
    expect(new Set(scheduled).size).toBe(chapters.length);
  });

  it('labels each period with the chapter to study', () => {
    const chapters = chaptersFor('welder-456a');
    const examDate = iso(new Date(2026, 0, 15));
    const items = generatePlanItems(examDate, chapters, 'daily', NOW);

    const labelled = items.filter((i) => i.chapterTitles.length === 1);
    expect(labelled.length).toBeGreaterThan(0);
    labelled.forEach((item) => {
      expect(item.label).toBe(`Day ${item.periodIndex}: ${item.chapterTitles[0]}`);
    });
  });

  it('returns no items when the exam date is not in the future', () => {
    expect(generatePlanItems('2025-01-01', chaptersFor('cook-415a'), 'weekly', NOW)).toEqual([]);
  });

  it('returns no items when the course has no chapters', () => {
    expect(generatePlanItems('2026-06-01', [], 'weekly', NOW)).toEqual([]);
  });
});

describe('withChapterData (legacy plan backfill)', () => {
  const getChapters = (slug) => chaptersFor(slug);

  it('adds chapter data to a plan saved before plans were chapter-based', () => {
    const legacyPlan = {
      courseSlug: 'welder-456a',
      examDate: '2026-06-01',
      planType: 'weekly',
      createdAt: NOW,
      items: [
        { id: 'week-1', label: 'Week 1: Safety and fundamentals', periodType: 'week', periodIndex: 1, completed: false },
          { id: 'week-2', label: 'Week 2: Fabricating activities', periodType: 'week', periodIndex: 2, completed: false },
      ],
    };

    const migrated = withChapterData(legacyPlan, getChapters, NOW);

    const scheduled = migrated.items.flatMap((i) => i.chapterIds);
    expect(scheduled).toHaveLength(chaptersFor('welder-456a').length);
    expect(new Set(scheduled).size).toBe(chaptersFor('welder-456a').length);
    expect(migrated.items.some((i) => i.chapterTitles.length > 0)).toBe(true);
  });

  it('preserves completion state when backfilling', () => {
    const legacyPlan = {
      courseSlug: 'welder-456a',
      examDate: '2026-06-01',
      planType: 'weekly',
      createdAt: NOW,
      items: [
        { id: 'week-1', label: 'Week 1', periodType: 'week', periodIndex: 1, completed: true, completedAt: NOW },
      ],
    };

    const migrated = withChapterData(legacyPlan, getChapters, NOW);
    expect(migrated.items[0].completed).toBe(true);
  });

  it('leaves plans that already have chapter data untouched', () => {
    const modernPlan = {
      courseSlug: 'welder-456a',
      examDate: '2026-06-01',
      planType: 'weekly',
      items: [
        { id: 'week-1', label: 'Week 1: Glossary', periodType: 'week', periodIndex: 1, chapterIds: ['ch-01'], chapterTitles: ['Glossary'] },
      ],
    };

    expect(withChapterData(modernPlan, getChapters, NOW)).toBe(modernPlan);
  });

  it('leaves plans for courses without chapter config untouched', () => {
    const unknownCoursePlan = {
      courseSlug: 'not-a-course',
      examDate: '2026-06-01',
      planType: 'weekly',
      items: [{ id: 'week-1', label: 'Week 1', periodType: 'week', periodIndex: 1 }],
    };

    expect(withChapterData(unknownCoursePlan, getChapters, NOW)).toBe(unknownCoursePlan);
  });
});

describe('date helpers', () => {
  it('counts whole days between two dates', () => {
    expect(daysBetween(new Date(2026, 0, 1), new Date(2026, 0, 22))).toBe(21);
  });

  it('parses a YYYY-MM-DD exam date as a local calendar day', () => {
    const parsed = parseExamDate('2026-03-05');
    expect(parsed.getFullYear()).toBe(2026);
    expect(parsed.getMonth()).toBe(2);
    expect(parsed.getDate()).toBe(5);
  });
});