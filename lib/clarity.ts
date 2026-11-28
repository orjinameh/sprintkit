export interface ClarityResult {
  summary: string;
  keyPoints: string[];
  actions: string[];
  response: string;
  source: 'local-heuristic' | 'model';
}

const ACTION_WORDS = /(need|should|must|fix|help|waiting|urgent|asap|follow up|todo|please|by \w+day|deadline)/i;

function sentences(input: string): string[] {
  return input
    .replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 3);
}

export function analyzeText(input: string): ClarityResult {
  const parts = sentences(input);
  if (parts.length === 0) {
    return {
      summary: 'Nothing to analyze yet — paste a message above.',
      keyPoints: [],
      actions: [],
      response: '',
      source: 'local-heuristic',
    };
  }

  const summary = parts[0].length > 180 ? `${parts[0].slice(0, 177)}…` : parts[0];
  const keyPoints = parts.slice(0, 4);
  const actions = parts.filter((s) => ACTION_WORDS.test(s)).slice(0, 4);
  const response = [
    'Hi — thanks for the detail. Here is what I have captured:',
    '',
    ...keyPoints.map((p, i) => `${i + 1}. ${p}`),
    '',
    actions.length > 0 ? `Next steps: ${actions.join(' ')}` : 'I will review and come back to you shortly.',
  ].join('\n');

  return { summary, keyPoints, actions, response, source: 'local-heuristic' };
}
