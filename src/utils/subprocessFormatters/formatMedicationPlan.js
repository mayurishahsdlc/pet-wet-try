import { stripHtml } from "./stripHtml";

export const formatMedicationPlan = (html) => {
  const lines = stripHtml(html).split("\n").filter(Boolean);

  let text = "💊 Medication Plan:\n";
  lines.forEach(line => {
    text += `- ${line.trim()}\n`;
  });

  return text.trim();
};
