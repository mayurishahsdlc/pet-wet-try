import { stripHtml } from "./stripHtml";

export const formatOtherPets = (html) => {
  const clean = stripHtml(html).trim();
  return `🐾 Other Pets:\n- ${clean}`;
};
