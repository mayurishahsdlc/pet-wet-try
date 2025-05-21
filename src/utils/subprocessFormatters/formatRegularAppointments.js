import { stripHtml } from "./stripHtml";

export const formatRegularAppointments = (html) => {
  const lines = stripHtml(html).split("\n").filter(Boolean);

  let text = "📅 Regular Appointments:\n";
  lines.forEach(line => {
    text += `- ${line.trim()}\n`;
  });

  return text.trim();
};
