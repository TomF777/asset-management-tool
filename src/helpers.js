export const capitalize = (word) => {
  return word[0].toUpperCase() + word.substring(1).toLowerCase();
};

export const calculateStorageCost = (price = 0, weight = 0, power = 0) => {
  return price * 0.1 + weight * 4 + power * 0.8;
};
