export const getRandomID = (): number => {
  const minId: number = 1;
  const maxId: number = 1025;
  const randomId: number =
    Math.floor(Math.random() * (maxId - minId + 1)) + minId;

  return randomId;
};
