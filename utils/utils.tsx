export const generateRandomAlphanumeric = () => {
  return Math.random().toString(36).toUpperCase().slice(2, 6);
};
