import { groq } from '@ai-sdk/groq';
import { convertToModelMessages, streamText, type UIMessage } from 'ai';

// Optional but nice: run on Edge and give the stream time.
export const runtime = 'edge';
export const maxDuration = 30;

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json();

  const result = streamText({
    model: groq('llama-3.1-8b-instant'), // fast + available on Groq
    system: 'You are a helpful assistant.',
    messages: convertToModelMessages(messages),
    // maxTokens: 512, // optional
  });

  return result.toUIMessageStreamResponse();
}
