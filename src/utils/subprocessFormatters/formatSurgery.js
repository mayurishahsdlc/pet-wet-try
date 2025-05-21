import { stripHtml } from "./stripHtml";

export const formatSurgery = (html) => {
  const raw = stripHtml(html).trim();
  const lines = raw.split("\n").map(line => line.trim()).filter(Boolean);

  let text = "🏥 Surgery Notes:\n";
  lines.forEach(line => {
    text += `- ${line}\n`;
  });

  return text.trim();
};
