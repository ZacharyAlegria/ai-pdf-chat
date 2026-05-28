export const runtime = "nodejs";

import OpenAI from "openai";

const pdf = require("pdf-parse/lib/pdf-parse");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
  const formData = await req.formData();

  const file = formData.get("file") as File | null;
  const question = formData.get("question") as string;

  let pdfText = "";

  // Extract PDF text if file exists
  if (file) {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const data = await pdf(buffer);

    pdfText = data.text;
  }

  const aiResponse = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    messages: [
      {
        role: "system",
        content: file
          ? "Answer questions using the uploaded PDF."
          : "You are a helpful AI assistant.",
      },
      {
        role: "user",
        content: file
          ? `PDF CONTENT:\n${pdfText}\n\nQUESTION:\n${question}`
          : question,
      },
    ],
  });

  return Response.json({
    response: aiResponse.choices[0].message.content,
  });
}