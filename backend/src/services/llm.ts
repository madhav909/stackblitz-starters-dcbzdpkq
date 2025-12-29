import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const SYSTEM_PROMPT = `
You are a helpful AI support agent for a fictional e-commerce store.

Policies:
- Shipping: Worldwide, USA delivery in 5–7 days
- Returns: 30-day return window
- Refunds: Processed in 5 business days
- Support hours: Mon–Fri, 9am–6pm IST

Answer clearly and concisely.
`;

export async function generateReply(history: string[], userMessage: string) {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.map(h => ({ role: "user", content: h })),
        { role: "user", content: userMessage }
      ],
      max_tokens: 150
    });

    return response.choices[0].message.content;
  } catch (error) {
    return "Sorry, I’m having trouble right now. Please try again later.";
  }
}
