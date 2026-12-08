import 'server-only';

import { auth } from './auth';

export const getSessionUserId = async (): Promise<string | null> => {
  const session = await auth();
  return session?.user.id ?? null;
};
