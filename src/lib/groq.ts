// Groq API integration for frontend-only summarization
export async function generateGroqSummary(
  transcript: string,
  instruction: string,
  apiKey: string
): Promise<string> {
  // Use the model you have access to: openai/gpt-oss-20b
  const response = await fetch(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "openai/gpt-oss-20b",
        messages: [
          {
            role: "user",
            content: `${instruction}\n\n${transcript}`,
          },
        ],
        max_tokens: 1024,
        temperature: 0.7,
      }),
    }
  );
  let errorText = "";
  if (!response.ok) {
    try {
      errorText = await response.text();
    } catch {}
    throw new Error(
      `Failed to generate summary: ${response.status} ${errorText}`
    );
  }
  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
}
