import { createContext } from 'react';

// Only a confirmed change of attempt should invalidate a mounted XBlock.
export const AttemptContext = createContext(null);

export function withAttempt(url, unitId, attempt) {
  if (attempt?.unitId !== unitId || !attempt?.sessionId) { return url; }
  const next = new URL(url, window.location.href);
  next.searchParams.set('unit_reset_nonce', `quiz-session:${attempt.sessionId}`);
  return next.toString();
}
