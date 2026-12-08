import 'server-only';

import { db } from '@/shared/lib/db';
import { createDemoData } from '@/shared/lib/demo-data';

export const isDemoDataOnSignupEnabled = () => process.env.DEMO_DATA_ON_SIGNUP === 'true';

export const seedDemoDataForNewUser = async (userId: string) => {
  if (!isDemoDataOnSignupEnabled()) return;

  try {
    await db.$transaction((tx) => createDemoData(tx, userId), { timeout: 20_000 });
  } catch (error: unknown) {
    process.stderr.write(`Demo data for user ${userId} failed: ${String(error)}\n`);
  }
};
