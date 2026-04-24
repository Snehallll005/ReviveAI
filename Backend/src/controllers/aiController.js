import { ChatHistory } from "../models/ChatHistory.js";
import { fetchRepoData } from "../services/githubService.js";
import { analyzeRepositoryWithAI, chatWithAI } from "../services/openaiService.js";
import { calculateRevivalScore, suggestContributors } from "../utils/revivalScore.js";

export async function analyzeRepo(req, res) {
  try {
    const { repoUrl } = req.body;
    if (!repoUrl) {
      return res.status(400).json({ message: "repoUrl is required" });
    }

    const repo = await fetchRepoData(repoUrl);
    const aiSummary = await analyzeRepositoryWithAI(repo);
    const revivalScore = calculateRevivalScore(repo);
    const contributors = suggestContributors(repo);

    return res.json({
      repository: {
        fullName: repo.full_name,
        description: repo.description,
        language: repo.language,
        stars: repo.stargazers_count,
        openIssues: repo.open_issues_count
      },
      revivalScore,
      contributors,
      analysis: aiSummary
    });
  } catch (error) {
    return res.status(500).json({ message: "Repository analysis failed", error: error.message });
  }
}

export async function chat(req, res) {
  try {
    const { repository, messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: "messages array is required" });
    }

    const reply = await chatWithAI(messages);

    if (req.user?.id) {
      await ChatHistory.create({
        userId: req.user.id,
        repository,
        messages: [...messages, { role: "assistant", content: reply }]
      });
    }

    return res.json({ reply });
  } catch (error) {
    return res.status(500).json({ message: "Chat request failed", error: error.message });
  }
}
