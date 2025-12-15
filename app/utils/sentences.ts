export const getRandomUnusedSentence = (
  sentences: string[],
  used: string[]
) => {
  const available = sentences.filter((s) => !used.includes(s));
  if (available.length === 0) return null;
  return available[Math.floor(Math.random() * available.length)];
};

export const getRandomItem = <T>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};
