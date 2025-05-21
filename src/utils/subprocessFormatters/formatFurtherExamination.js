export const formatFurtherExamination = (note) => {
  let text = "🔬 Further Examination:\n";

  const lines = note.split("\n").map(l => l.trim()).filter(Boolean);
  lines.forEach(line => {
    if (line) text += `- ${line}\n`;
  });

  return text.trim();
};
