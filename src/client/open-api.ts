import { OpenAI } from "openai";

export const openApi = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});