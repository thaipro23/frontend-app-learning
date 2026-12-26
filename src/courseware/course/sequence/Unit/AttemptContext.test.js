import { withAttempt } from './AttemptContext';

describe('Unit attempt URL', () => {
  const url = 'https://lms.example.test/xblock/unit?view=student_view#jump';
  it('only adds the confirmed attempt for the same unit', () => {
    expect(withAttempt(url, 'unit', null)).toBe(url);
    expect(withAttempt(url, 'unit', { unitId: 'other', sessionId: 's1' })).toBe(url);
    const next = new URL(withAttempt(url, 'unit', { unitId: 'unit', sessionId: 's2' }));
    expect(next.searchParams.get('unit_reset_nonce')).toBe('quiz-session:s2');
    expect(next.searchParams.get('view')).toBe('student_view');
    expect(next.hash).toBe('#jump');
  });
});
