export const getTotalDinitosRewardsSelectedQty = (dinitosRewardsArray = []) => {
  let totalDinitos = 0;
  if (!dinitosRewardsArray.length) {
    return totalDinitos;
  }
  const onlyDinitosQty = dinitosRewardsArray.map(reward => reward.dinitos_qty);

  totalDinitos = onlyDinitosQty.reduce((prevValue, currentValue) => {
    return Number(prevValue) + Number(currentValue);
  }, 0);

  return totalDinitos;
};

export const OPERATIONS = {
  ADD: '+',
  SUBS: '-',
};
export const RewardType = {
  PRODUCT: '0',
  DELIVERY: '1',
  COUPON: '2',
};

export const PERCENTAGE_MAX = 100;
export const replaceDinitosQty = ({ qty = 0, textToReplace = '' }) => {
  return textToReplace.replace(/\[(.*?)\]/, qty);
};

export const updatedDinitosQty = ({
  dinitosQty,
  qtyToUpdate,
  operation = OPERATIONS.SUBS,
}) => {
  let dinitosUpdated = 0;
  const qtyToUpdateToNumber = Number(qtyToUpdate);
  const dinitosQtyToNumber = Number(dinitosQty);

  if (isNaN(dinitosQtyToNumber) || isNaN(qtyToUpdateToNumber)) {
    return dinitosUpdated;
  }

  if (operation === OPERATIONS.SUBS) {
    dinitosUpdated = dinitosQtyToNumber - qtyToUpdateToNumber;
  }
  if (operation === OPERATIONS.ADD) {
    dinitosUpdated = dinitosQtyToNumber + qtyToUpdateToNumber;
  }

  return dinitosUpdated;
};
