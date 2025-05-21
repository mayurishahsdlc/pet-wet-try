import { stripHtml } from "./stripHtml";

export const formatProphylaxis = (html) => {
  const raw = stripHtml(html).trim();
  const sentences = raw.split("..").map(s => s.trim()).filter(Boolean);

  let text = "🩺 Prophylaxis Notes:\n";
  sentences.forEach(line => {
    text += `- ${line}.\n`;
  });

  return text.trim();
};
