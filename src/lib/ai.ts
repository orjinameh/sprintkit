/**
 * Placeholder assistant. Replace `generateSuggestion` with a real API call once
 * the hackathon problem statement is revealed on 2026-12-09.
 */
export async function generateSuggestion(prompt: string): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 550));
  const topic = prompt.trim().slice(0, 80) || 'your idea';
  return [
    `Quick take on “${topic}”:`,
    '',
    '1. Name the user and the single painful moment you are fixing.',
    '2. Build the smallest end-to-end path that proves the fix.',
    '3. Make the result visible in under 10 seconds.',
    '4. Add one delightful detail judges will remember.',
    '',
    'Wire this function to your model API for domain-specific answers.',
  ].join('\n');
}
