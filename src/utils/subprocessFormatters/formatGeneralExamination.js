export const formatGeneralExamination = (textBlock) => {
  const lines = textBlock.split("\n").map(l => l.trim()).filter(Boolean);

  let text = "🧾 General Examination:\n";
  lines.forEach(line => {
    text += `- ${line}\n`;
  });

  return text.trim();
};
