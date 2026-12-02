import express from 'express';
import StudyPlan from '../models/StudyPlan.js';
import Course from '../models/Course.js';
import { protect } from '../middleware/auth.js';
import {
  STUDY_PLAN_COURSE_SLUGS,
  DAYS_FOR_DAILY_PLAN,
  getStudyPlanChapters,
} from '../config/studyPlanChapters.js';
import { generatePlanItems, parseExamDate, startOfDay, daysBetween, withChapterData } from '../utils/studyPlanGenerator.js';

const router = express.Router();

router.use(protect);

/** Regenerate items for plans saved before plans were chapter-based. */
function withChapters(plan) {
  return withChapterData(plan, getStudyPlanChapters);
}

// @route   GET /api/users/study-plans
// @desc    List current user's study plans (newest first)
// @access  Private
router.get('/', async (req, res) => {
  try {
    const plans = await StudyPlan.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .lean();
    res.json(plans.map(withChapters));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/users/study-plans/courses
// @desc    List course slugs and titles available for study plans
// @access  Private
router.get('/courses', async (req, res) => {
  try {
    const configured = await Course.find({
      slug: { $in: STUDY_PLAN_COURSE_SLUGS },
      isPublished: true,
    })
      .select('slug title')
      .lean();

    // Include any other published courses (they have no chapter data yet)
    const extras = await Course.find({
      slug: { $nin: STUDY_PLAN_COURSE_SLUGS },
      isPublished: true,
    })
      .select('slug title')
      .lean();

    const bySlug = new Map();
    for (const c of [...configured, ...extras]) {
      bySlug.set(c.slug, c);
    }

    // Prefer configured order, then extras
    const ordered = [
      ...STUDY_PLAN_COURSE_SLUGS.map((slug) => bySlug.get(slug)).filter(Boolean),
      ...extras.filter((c) => !STUDY_PLAN_COURSE_SLUGS.includes(c.slug)),
    ];

    // If DB has no matching courses yet, still return configured slugs so UI works
    if (!ordered.length) {
      return res.json(
        STUDY_PLAN_COURSE_SLUGS.map((slug) => ({ slug, title: slug }))
      );
    }

    res.json(ordered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/users/study-plans
// @desc    Create a new study plan (generate from courseSlug + examDate)
// @access  Private
router.post('/', async (req, res) => {
  try {
    const courseSlug = typeof req.body.courseSlug === 'string' ? req.body.courseSlug.trim() : '';
    const { examDate } = req.body;
    if (!courseSlug || !examDate) {
      return res.status(400).json({ message: 'courseSlug and examDate are required' });
    }

    const course = await Course.findOne({ slug: courseSlug, isPublished: true }).select('title slug').lean();
    const chapters = getStudyPlanChapters(courseSlug, course);
    if (!chapters || !chapters.length) {
      return res.status(400).json({
        message: 'Invalid course for study plan',
        supportedCourses: STUDY_PLAN_COURSE_SLUGS,
      });
    }

    const exam = parseExamDate(examDate);
    const today = startOfDay(new Date());
    if (exam <= today) {
      return res.status(400).json({ message: 'Exam date must be in the future' });
    }
    const daysUntil = daysBetween(today, exam);
    const planType = daysUntil <= DAYS_FOR_DAILY_PLAN ? 'daily' : 'weekly';
    const items = generatePlanItems(exam, chapters, planType);
    if (!items.length) {
      return res.status(400).json({ message: 'Could not generate plan' });
    }
    const plan = await StudyPlan.create({
      user: req.user._id,
      courseSlug,
      courseTitle: course?.title || courseSlug,
      examDate: exam,
      planType,
      items,
    });
    res.status(201).json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/users/study-plans/:id
// @desc    Get one study plan
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).lean();
    if (!plan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }
    res.json(withChapters(plan));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PATCH /api/users/study-plans/:id/items/:itemId
// @desc    Toggle completion for a plan item
// @access  Private
router.patch('/:id/items/:itemId', async (req, res) => {
  try {
    const plan = await StudyPlan.findOne({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!plan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }
    const item = plan.items.find((i) => i.id === req.params.itemId);
    if (!item) {
      return res.status(404).json({ message: 'Plan item not found' });
    }
    item.completed = !item.completed;
    item.completedAt = item.completed ? new Date() : undefined;
    plan.updatedAt = new Date();
    await plan.save();
    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/users/study-plans/:id
// @desc    Delete a study plan
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const plan = await StudyPlan.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });
    if (!plan) {
      return res.status(404).json({ message: 'Study plan not found' });
    }
    res.json({ message: 'Study plan deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
