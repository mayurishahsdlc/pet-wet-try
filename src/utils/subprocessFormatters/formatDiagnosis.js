import { stripHtml } from "./stripHtml";

export const formatDiagnosis = (html) => {
  const clean = stripHtml(html).trim();
  const parts = clean.split(/(?=\b[A-Z][a-z]+\sDiagnosis:)/g); // e.g., "Final Diagnosis:"
  
  let text = "🩺 Diagnosis Notes:\n";
  parts.forEach(part => {
    text += `- ${part.trim()}\n`;
  });

  return text.trim();
};
