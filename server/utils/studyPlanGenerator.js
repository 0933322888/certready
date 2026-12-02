/**
 * Pure study-plan scheduling helpers.
 *
 * A plan is a list of periods (weeks or days) between today and the exam date.
 * Every chapter of the course is assigned to exactly one period, so the
 * candidate always knows which chapter to study in each period.
 */

export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

/** Parse HTML date input (YYYY-MM-DD) as local calendar day to avoid UTC off-by-one. */
export function parseExamDate(examDate) {
  if (typeof examDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(examDate.trim())) {
    const [y, m, d] = examDate.trim().split('-').map(Number);
    return startOfDay(new Date(y, m - 1, d));
  }
  return startOfDay(new Date(examDate));
}

/** Whole calendar days from `from` to `to` (both normalised to start of day). */
export function daysBetween(from, to) {
  return Math.floor((startOfDay(to) - startOfDay(from)) / (24 * 60 * 60 * 1000));
}

/**
 * Distribute chapters evenly across `periodCount` periods, preserving course order.
 * Each chapter lands in exactly one period.
 */
export function groupChaptersByPeriod(chapters, periodCount) {
  const count = Math.max(1, periodCount);
  const groups = Array.from({ length: count }, () => []);
  chapters.forEach((chapter, index) => {
    const slot = Math.min(count - 1, Math.floor((index * count) / chapters.length));
    groups[slot].push(chapter);
  });
  return groups;
}

/** Human label for a period, e.g. "Week 3: Wall and Roof Framing" or "Day 5: Safety on the Job". */
export function buildPeriodLabel(periodType, periodIndex, group) {
  const prefix = periodType === 'day' ? `Day ${periodIndex}` : `Week ${periodIndex}`;
  if (!group.length) return `${prefix}: Review and practice exams`;
  if (group.length === 1) return `${prefix}: ${group[0].title}`;
  return `${prefix}: ${group.map((c) => c.title).join(', ')}`;
}

/**
 * Generate plan items: either weekly or daily from today until examDate (exclusive).
 * Every chapter in `chapters` is scheduled exactly once.
 */
export function generatePlanItems(examDate, chapters, planType, now = new Date()) {
  const today = startOfDay(now);
  const exam = startOfDay(new Date(examDate));
  if (exam <= today || !chapters?.length) {
    return [];
  }
  const totalDays = daysBetween(today, exam);
  const isDaily = planType === 'daily' || planType === 'day';
  const periodCount = isDaily
    ? Math.max(1, totalDays)
    : Math.max(1, Math.ceil(totalDays / 7));
  const groups = groupChaptersByPeriod(chapters, periodCount);
  const items = [];

  for (let i = 0; i < periodCount; i++) {
    const periodIndex = i + 1;
    const group = groups[i];
    const startDate = isDaily ? addDays(today, i) : addDays(today, i * 7);
    const endDate = isDaily ? addDays(today, i) : addDays(today, i * 7 + 6);
    items.push({
      id: `${isDaily ? 'day' : 'week'}-${periodIndex}`,
      label: buildPeriodLabel(isDaily ? 'day' : 'week', periodIndex, group),
      periodType: isDaily ? 'day' : 'week',
      periodIndex,
      startDate,
      endDate,
      chapterIds: group.map((c) => c.id),
      chapterTitles: group.map((c) => c.title),
      completed: false,
    });
  }
  return items;
}

/**
 * Add chapter data to a plan that was saved before plans were chapter-based.
 * Completion state is preserved by matching item ids. Plans that already carry
 * chapter data, or whose course has no chapter config, are returned unchanged.
 */
export function withChapterData(plan, getChapters, now = new Date()) {
  const items = plan?.items || [];
  const alreadyHasChapters = items.some(
    (item) => item.chapterIds?.length || item.chapterTitles?.length
  );
  if (alreadyHasChapters || !plan) return plan;

  const chapters = getChapters(plan.courseSlug);
  if (!chapters?.length) return plan;

  const regenerated = generatePlanItems(
    plan.examDate,
    chapters,
    plan.planType,
    plan.createdAt ? new Date(plan.createdAt) : now
  );
  if (!regenerated.length) return plan;

  const completedById = new Map(items.map((item) => [item.id, item]));
  return {
    ...plan,
    items: regenerated.map((item) => {
      const previous = completedById.get(item.id);
      return previous?.completed
        ? { ...item, completed: true, completedAt: previous.completedAt }
        : item;
    }),
  };
}