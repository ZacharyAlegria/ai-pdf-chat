"use client";

import { useState } from "react";

export default function Home() {
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  async function askAI() {
    if (!question.trim()) return;

    setLoading(true);
    setResponse("");

    const formData = new FormData();

    // Add PDF if one was uploaded
    if (file) {
      formData.append("file", file);
    }

    formData.append("question", question);

    const res = await fetch("/api/chat", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    setResponse(data.response);
    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-zinc-900 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-zinc-800 rounded-2xl p-6">
        <h1 className="text-4xl font-bold mb-2">
          AI PDF Processor
        </h1>

        <p className="text-zinc-400 mb-6">
          Ask questions normally or upload a PDF for extra context.
        </p>

        {/* PDF upload */}
        <input
          type="file"
          accept="application/pdf"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="mb-4 block w-full text-sm"
        />

        {/* User input */}
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
          className="w-full h-32 bg-zinc-700 rounded-xl p-4 mb-4 resize-none outline-none"
        />

        <button
          onClick={askAI}
          disabled={loading}
          className="bg-white text-black px-4 py-2 rounded-xl font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>

        {/* AI response */}
        {response && (
          <div className="mt-6 bg-zinc-700 rounded-xl p-4 whitespace-pre-wrap break-words overflow-auto max-h-96">
            {response}
          </div>
        )}
      </div>
    </main>
  );
}