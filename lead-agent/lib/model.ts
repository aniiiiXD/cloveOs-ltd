import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

const hyde = createOpenAICompatible({
  name: 'hyde',
  baseURL: process.env.HYDE_INFERENCE_BASE_URL ?? 'https://inference.hyde.tech/v1',
  apiKey: process.env.HYDE_INFERENCE_API_KEY
});

export const model = hyde(process.env.HYDE_INFERENCE_MODEL ?? 'hyde/glm-5.3-flash');
