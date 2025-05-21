import { stripHtml } from "./stripHtml";

export const formatSymptoms = (html) => {
  const clean = stripHtml(html);
  const sections = clean.split(/(?=\b[A-Z][^:]*:)/g);
  
  let text = "🧾 Symptoms:\n";

  sections.forEach(section => {
    const [title, ...items] = section.split(":");
    if (items.length) {
      text += `\n${title.trim()}:\n`;
      const list = items.join(":").split(/(?=\b[A-Z])/g);
      list.forEach(item => {
        const trimmed = item.trim();
        if (trimmed) text += `- ${trimmed}\n`;
      });
    }
  });

  return text.trim();
};
