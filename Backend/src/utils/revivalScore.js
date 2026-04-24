export function calculateRevivalScore(repo) {
  const stars = Math.min(repo.stargazers_count || 0, 3000) / 30;
  const issuesPenalty = Math.min(repo.open_issues_count || 0, 100) * 0.3;
  const forksBoost = Math.min(repo.forks_count || 0, 1000) / 20;
  const docsBoost = repo.description ? 8 : 0;
  const score = Math.max(0, Math.min(100, Math.round(stars + forksBoost + docsBoost - issuesPenalty + 35)));
  return score;
}

export function suggestContributors(repo) {
  const language = repo.language || "JavaScript";
  return [
    `Contributors active in ${language} open-source projects`,
    "Developers with recent issue triage contributions",
    "Maintainers interested in AI tooling and dev productivity"
  ];
}
