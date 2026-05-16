import Groq from 'groq-sdk';

const client = new Groq({
  apiKey: 'LLM KEY',
});

export async function callLLM(systemPrompt, history, userMessage) {
  const messages = [
    ...history,
    { role: 'user', content: userMessage },
  ];

  const response = await client.chat.completions.create({
    model: 'llama-3.3-70b-versatile',
    max_tokens: 4096,
    temperature: 0.2,
    messages: [
      { role: 'system', content: systemPrompt },
      ...messages,
    ],
  });

  const rawText = response.choices[0].message.content;

  // Strip markdown code fences if Groq wraps JSON in ```json ... ```
  const cleaned = rawText
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch (err) {
    console.error('Failed to parse LLM response:', cleaned);
    throw new Error('LLM returned invalid JSON');
  }
}