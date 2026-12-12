import { createContext, useContext } from 'react';
import type { Profile } from './types';

export interface AppCtx {
  profile: Profile;
  signOut: () => void;
}
export const Ctx = createContext<AppCtx | null>(null);
export function useApp(): AppCtx {
  const c = useContext(Ctx);
  if (!c) throw new Error('No profile selected');
  return c;
}
