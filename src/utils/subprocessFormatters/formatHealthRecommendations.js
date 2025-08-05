import { stripHtml } from "./stripHtml";

export const formatHealthRecommendations = (html) => {
  const lines = stripHtml(html).split("\n").filter(Boolean);

  let text = "Health Recommendations:\n";
  lines.forEach(line => {
    text += `- ${line.trim()}\n`;
  });

  return text.trim();
};
