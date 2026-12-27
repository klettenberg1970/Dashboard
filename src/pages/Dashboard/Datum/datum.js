
export const datum = (jetzt = new Date()) => {
  const tag = jetzt.getDate().toString().padStart(2, '0');
  const monat = (jetzt.getMonth() + 1).toString().padStart(2, '0');
  const jahr = jetzt.getFullYear();
  return `${tag}.${monat}.${jahr}`;
};

export const uhrzeit = (jetzt = new Date()) => {
  const stunden = jetzt.getHours().toString().padStart(2, '0');
  const minuten = jetzt.getMinutes().toString().padStart(2, '0');
  return `${stunden}:${minuten}`;
};