import { streamText, createProviderRegistry } from 'ai';
import { openai } from '@ai-sdk/openai';
import { google } from '@ai-sdk/google';
import { groq } from '@ai-sdk/groq'; // Add this
import dotenv from 'dotenv';

dotenv.config();

const registry = createProviderRegistry({
  openai,
  google,
  groq, // This registers the 'groq:' prefix
});

async function callAgent(modelId = 'groq:llama-3.3-70b-versatile', prompt, temperature = 0.2) {
  
  const result = streamText({
    model: registry.languageModel(modelId), 
    prompt: prompt,
    temperature: temperature,
  });

  result.usage.then((usage) => {
    console.log('\nToken usage for', modelId, ':', usage);
  });

  return result;
}

export default callAgent;