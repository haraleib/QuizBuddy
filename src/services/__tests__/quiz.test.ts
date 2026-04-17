import { QuizEngine } from '../quiz';
import { STATIC_QUESTIONS } from '../../data/questions';
import { UserSettings } from '../../types';

const makeSettings = (overrides?: Partial<UserSettings>): UserSettings => ({
  dailyTarget: 3,
  reminderTimes: ['09:00'],
  country: 'AT',
  language: 'de',
  regionBias: 'balanced',
  ...overrides,
});

describe('QuizEngine', () => {
  describe('fetchQuestion', () => {
    test('should return a question with required properties', async () => {
      const question = await QuizEngine.fetchQuestion(makeSettings());

      expect(question).toBeDefined();
      expect(question.id).toBeDefined();
      expect(question.category).toBeDefined();
      expect(question.question).toBeDefined();
      expect(question.choices.length).toBeGreaterThanOrEqual(2);
      expect(question.answerId).toBeDefined();
    });

    test('should return a question with valid answer id', async () => {
      const question = await QuizEngine.fetchQuestion(makeSettings());
      const answerIds = question.choices.map(c => c.id);

      expect(answerIds).toContain(question.answerId);
    });

    test('should return local German question in de mode', async () => {
      const question = await QuizEngine.fetchQuestion(makeSettings({ language: 'de' }));

      expect(question).toBeDefined();
      expect(STATIC_QUESTIONS.map(q => q.id)).toContain(question.id);
    });

    test('should fall back to static questions on API failure in en mode', async () => {
      global.fetch = jest.fn(() =>
        Promise.reject(new Error('Network error'))
      ) as jest.Mock;

      const question = await QuizEngine.fetchQuestion(makeSettings({ language: 'en' }));

      expect(question).toBeDefined();
      expect(STATIC_QUESTIONS.map(q => q.id)).toContain(question.id);
    });

    test('should prefer regional questions with regional bias', async () => {
      const settings = makeSettings({ country: 'AT', regionBias: 'regional' });
      const questions = await Promise.all(
        Array.from({ length: 10 }, () => QuizEngine.fetchQuestion(settings))
      );

      const atQuestions = questions.filter(q => q.region === 'AT');
      expect(atQuestions.length).toBeGreaterThan(0);
    });

    test('should avoid already-answered question IDs', async () => {
      const allIds = STATIC_QUESTIONS.filter(q => q.region === 'AT').map(q => q.id);
      // Remove all but one
      const answeredIds = new Set(allIds.slice(0, allIds.length - 1));
      const lastId = allIds[allIds.length - 1];

      const settings = makeSettings({ country: 'AT', regionBias: 'regional' });
      const question = await QuizEngine.fetchQuestion(settings, answeredIds);

      expect(question.id).toBe(lastId);
    });
  });

  describe('evaluate', () => {
    test('should return true for correct answer', () => {
      const question = {
        id: '1', category: 'Test', question: 'Test?',
        choices: [{ id: 'a', text: 'Wrong' }, { id: 'b', text: 'Correct' }],
        answerId: 'b',
      };
      expect(QuizEngine.evaluate(question, 'b')).toBe(true);
    });

    test('should return false for incorrect answer', () => {
      const question = {
        id: '1', category: 'Test', question: 'Test?',
        choices: [{ id: 'a', text: 'Wrong' }, { id: 'b', text: 'Correct' }],
        answerId: 'b',
      };
      expect(QuizEngine.evaluate(question, 'a')).toBe(false);
    });
  });

  describe('makeStatsEntry', () => {
    test('should create a stats entry with correct properties', () => {
      const question = {
        id: 'q1', category: 'Test', question: 'Test?',
        choices: [{ id: 'a', text: 'A' }], answerId: 'a',
      };

      const entry = QuizEngine.makeStatsEntry(question, true);
      expect(entry.questionId).toBe('q1');
      expect(entry.correct).toBe(true);
      expect(entry.answeredAt).toBeDefined();
    });

    test('should record both correct and incorrect answers', () => {
      const question = {
        id: 'q1', category: 'Test', question: 'Test?',
        choices: [{ id: 'a', text: 'A' }], answerId: 'a',
      };

      expect(QuizEngine.makeStatsEntry(question, true).correct).toBe(true);
      expect(QuizEngine.makeStatsEntry(question, false).correct).toBe(false);
    });
  });
});
