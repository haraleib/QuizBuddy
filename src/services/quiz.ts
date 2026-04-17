import { Question, StatsEntry, UserSettings } from '../types';
import { STATIC_QUESTIONS } from '../data/questions';

const safeDecode = (value: unknown): string => {
  if (typeof value !== 'string') return '';
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
};

const shuffleArray = <T>(arr: T[]): T[] => {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

const isValidApiItem = (item: unknown): item is {
  question: string;
  correct_answer: string;
  incorrect_answers: string[];
  category: string;
} => {
  if (typeof item !== 'object' || item === null) return false;
  const obj = item as Record<string, unknown>;
  return (
    typeof obj.question === 'string' &&
    typeof obj.correct_answer === 'string' &&
    Array.isArray(obj.incorrect_answers) &&
    obj.incorrect_answers.every((a: unknown) => typeof a === 'string') &&
    typeof obj.category === 'string'
  );
};

const toQuestion = (apiItem: unknown): Question | null => {
  if (!isValidApiItem(apiItem)) return null;

  const correctAnswer = safeDecode(apiItem.correct_answer);
  const incorrect = apiItem.incorrect_answers.map(safeDecode);
  const options = shuffleArray(
    [...incorrect, correctAnswer].map((text, i) => ({
      id: String.fromCharCode(97 + i),
      text,
    }))
  );

  const answer = options.find((o) => o.text === correctAnswer);
  if (!answer) return null;

  return {
    id: `api-${Date.now()}-${Math.floor(Math.random() * 10000)}`,
    category: safeDecode(apiItem.category),
    question: safeDecode(apiItem.question),
    choices: options,
    answerId: answer.id,
    region: 'global',
  };
};

const pickWeightedQuestion = (
  pool: Question[],
  country: string,
  regionBias: string,
  answeredIds: Set<string>
): Question => {
  // Filter out already-answered questions first
  let available = pool.filter((q) => !answeredIds.has(q.id));
  if (available.length === 0) available = pool; // Reset if all answered

  if (regionBias === 'global') {
    // Prefer global questions
    const global = available.filter((q) => q.region === 'global');
    if (global.length > 0) available = global;
  } else if (regionBias === 'regional') {
    // Prefer country-specific, but fall back to all
    const regional = available.filter((q) => q.region === country);
    if (regional.length > 0) available = regional;
  } else {
    // Balanced: mix regional and global (weight regional 2x)
    const regional = available.filter((q) => q.region === country);
    const global = available.filter((q) => q.region === 'global');
    const weighted = [...regional, ...regional, ...global];
    if (weighted.length > 0) available = weighted;
  }

  return available[Math.floor(Math.random() * available.length)];
};

export const QuizEngine = {
  fetchQuestion: async (
    settings?: UserSettings,
    answeredIds?: Set<string>
  ): Promise<Question> => {
    const lang = settings?.language ?? 'de';
    const country = settings?.country ?? 'AT';
    const regionBias = settings?.regionBias ?? 'balanced';
    const answered = answeredIds ?? new Set<string>();

    // English mode: try API first
    if (lang === 'en') {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);
        const response = await fetch(
          'https://opentdb.com/api.php?amount=1&type=multiple&encode=url3986',
          { signal: controller.signal }
        );
        clearTimeout(timeoutId);

        if (!response.ok) throw new Error('Network response not ok');
        const json = await response.json();
        if (json.response_code === 0 && Array.isArray(json.results) && json.results.length > 0) {
          const q = toQuestion(json.results[0]);
          if (q) return q;
        }
        throw new Error('Invalid API response');
      } catch {
        // Fall back to local dataset
      }
    }

    // German mode or API fallback: use local dataset with region weighting
    return pickWeightedQuestion(STATIC_QUESTIONS, country, regionBias, answered);
  },

  evaluate: (question: Question, choiceId: string): boolean => {
    return question.answerId === choiceId;
  },

  makeStatsEntry: (question: Question, correct: boolean): StatsEntry => ({
    questionId: question.id,
    answeredAt: new Date().toISOString(),
    correct,
  }),
};
