import { stripHtml } from "./stripHtml";

export const formatFeeding = (feedingArray) => {
  if (!Array.isArray(feedingArray) || feedingArray.length === 0) {
    return "🍽 Feeding: No data available.";
  }

  let text = "🍽 Feeding:\n";

  feedingArray.forEach((item) => {
    const type = Object.keys(item).find((key) => key !== "with" && key !== "notes");
    if (type) {
      const label = type.replace(/([A-Z])/g, " $1").replace(/^\w/, c => c.toUpperCase());
      text += `- ${label}: ${item.with}\n`;
    }
  });

  const feedingNotes = feedingArray.find(f => f.notes)?.notes;
  if (feedingNotes) {
    const feedingText = stripHtml(feedingNotes)
      .split(".")
      .map(p => p.trim())
      .filter(Boolean)
      .map(p => `- ${p}.`)
      .join("\n");
    text += `\nFeeding Notes:\n${feedingText}`;
  }

  return text.trim();
};
