import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

// Create OpenAI client using env variable
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Analyze GitHub repo
export async function analyzeRepositoryWithAI(repoData) {
  try {
    const prompt = `Analyze this GitHub repository and return concise bullet points:
    Name: ${repoData.full_name}
    Description: ${repoData.description}
    Language: ${repoData.language}
    Stars: ${repoData.stargazers_count}
    Forks: ${repoData.forks_count}
    Open Issues: ${repoData.open_issues_count}`;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
    });

    return response.output_text;
  } catch (error) {
    console.error("AI Analysis Error:", error);
    return "Error analyzing repository";
  }
}

// Chat with AI
export async function chatWithAI(messages) {
  try {
    const formattedInput = messages
      .map((m) => `${m.role}: ${m.content}`)
      .join("\n");

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: formattedInput,
    });

    return response.output_text;
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "Error in AI response";
  }
}