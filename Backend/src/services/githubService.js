import axios from "axios";

export async function fetchRepoData(repoUrl) {
  const parsed = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/i);
  if (!parsed) {
    throw new Error("Invalid GitHub repository URL");
  }

  const [, owner, repoWithGit] = parsed;
  const repo = repoWithGit.replace(/\.git$/, "");
  const endpoint = `https://api.github.com/repos/${owner}/${repo}`;

  const response = await axios.get(endpoint, {
    headers: process.env.GITHUB_TOKEN
      ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
      : undefined
  });

  return response.data;
}
