import Router from 'koa-router';
import OpenAI from "openai";

const router = new Router();
const client = new OpenAI({
  // Where can you get this mysterious token https://openai.com/api/
  apiKey: "<Token>"
});

router.post("/chat", async (ctx) => {
  try {
    const { message } = ctx.request.body as { message: string };
    console.log(message)

    if (!message) {
      ctx.status = 400;
      ctx.body = { error: "Message is required" };
      return;
    }

    // Call OpenAI ChatGPT API
    const response = await client.chat.completions.create({
      model: "gpt-4", // or gpt-4
      messages: [{ role: "user", content: message }]
    });

    ctx.body = {
      reply: response.choices[0].message.content
    };
  } catch (error: any) {
    console.error("Error calling OpenAI:", error.response?.data || error.message);
    ctx.status = 500;
    ctx.body = { error: "Failed to get response from OpenAI" };
  }
});

export default router;