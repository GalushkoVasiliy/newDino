import { strings } from 'resources/locales/i18n';

export const filterBySelectedArray = ({
  selectedArray = [],
  rewardsArray = [],
}) => {
  if (!rewardsArray?.length) {
    return [];
  }

  if (!selectedArray?.length) {
    return rewardsArray;
  }

  const filteredRewards = rewardsArray.filter(
    reward => !selectedArray.some(selected => selected?.id === reward?.id),
  );

  return filteredRewards;
};

/**
 * The function `getSortedAndFilteredArray` takes an array of objects, extracts a specific property
 * value, sorts the array based on that property, and filters out objects with the minimum value of
 * that property.
 * @param [missingRewardsArray] - The function `getSortedAndFilteredArray` takes an array called
 * `missingRewardsArray` as a parameter. This array contains objects representing rewards, with each
 * object having a property `dinitos_qty` that holds a numerical value.
 * @returns The function `getSortedAndFilteredArray` returns an object with two properties: `arr` and
 * `minValue`. The `arr` property contains an array of objects from the input `missingRewardsArray`
 * that have the minimum value of `dinitos_qty`, sorted in ascending order. The `minValue` property
 * contains the minimum value of `dinitos_qty` found in the
 */
export const getSortedAndFilteredArray = (missingRewardsArray = []) => {
  const missingInfo = { arr: {}, minValue: 0 };
  if (!missingRewardsArray?.length) {
    return missingInfo;
  }

  const arrayOfDinitosQty = missingRewardsArray.map(reward =>
    Number(reward?.dinitos_qty),
  );

  if (arrayOfDinitosQty.some(reward => isNaN(reward))) {
    return missingInfo;
  }

  const minValue = Math.min(...arrayOfDinitosQty);
  missingInfo.minValue = minValue;

  const sortedArray = missingRewardsArray.sort(
    (a, b) => Number(a?.dinitos_qty) - Number(b?.dinitos_qty),
  );

  const filteredByMinValue = sortedArray?.filter(
    reward => Number(reward?.dinitos_qty) === minValue,
  );
  missingInfo.arr = filteredByMinValue;

  return missingInfo;
};

export const getDinitosText = ({ totalDinitos = 0 }) => {
  if (!totalDinitos) {
    return '';
  }
  const dinitosText = strings(
    totalDinitos > 1 ? 'cart.rewards.dinitos' : 'cart.rewards.dinito',
    { qty: totalDinitos },
  );
  return dinitosText;
};
