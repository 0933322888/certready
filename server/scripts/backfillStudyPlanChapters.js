import mongoose from 'mongoose';
import dotenv from 'dotenv';
import connectDB from '../config/db.js';
import StudyPlan from '../models/StudyPlan.js';
import { getStudyPlanChapters } from '../config/studyPlanChapters.js';
import { withChapterData } from '../utils/studyPlanGenerator.js';

dotenv.config();

/**
 * Persist chapter data onto study plans created before plans were chapter-based.
 * Completion state is preserved by matching item ids. Plans that already have
 * chapter data are skipped.
 *
 * The API also backfills on read, so this script is optional — it exists to
 * migrate stored data once rather than on every request.
 */
async function run() {
  await connectDB();

  try {
    const plans = await StudyPlan.find({});
    let updated = 0;

    for (const plan of plans) {
      const original = plan.toObject();
      const migrated = withChapterData(original, getStudyPlanChapters);
      if (migrated === original) continue;

      plan.items = migrated.items;
      plan.markModified('items');
      await plan.save();
      updated++;
    }

    console.log(`Backfilled chapters on ${updated} study plan(s).`);
  } catch (error) {
    console.error('Failed to backfill study plan chapters:', error);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

run();