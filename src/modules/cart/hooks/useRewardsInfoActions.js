import { filterBySelectedArray } from '../utils';

export const useRewardsInfoActions = props => {
  const _setCartItemState = ({ prop, value }) => {
    props?.setCartItemState({
      prop,
      value,
    });
  };

  const _getMissingAndRedeemableDinitos = (arrayToOperate = []) => {
    const currentDinitos = props?.totalDinitosUpdated || 0;
    const arrayToFilter = arrayToOperate;

    const arrayDinitosToRedeem = [];
    const arrayMissingDinitos = [];

    if (!arrayToFilter?.length) {
      return;
    }

    console.log({ arrayToFilter });
    arrayToFilter?.forEach(reward => {
      if (!reward?.dinitos_qty) {
        return;
      }
      if (reward.dinitos_qty <= currentDinitos) {
        arrayDinitosToRedeem.push(reward);
        return;
      }
      arrayMissingDinitos.push(reward);
    });

    _setCartItemState({
      prop: 'dinitosToRedeem',
      value: [...arrayDinitosToRedeem],
    });
    _setCartItemState({
      prop: 'dinitosMissingToRedeem',
      value: [...arrayMissingDinitos],
    });
  };

  const _setDinitosToOperate = () => {
    const rewards = props?.rewards;
    const rewardsOnCart = props?.rewardsOnCart;
    let filteredArray = rewards;

    if (rewards?.length) {
      filteredArray = filterBySelectedArray({
        selectedArray: rewardsOnCart,
        rewardsArray: rewards,
      });
    }

    const arrayToOperate = props?.excludeSelectedRewards
      ? rewards
      : filteredArray;

    _getMissingAndRedeemableDinitos(arrayToOperate);
  };

  return {
    _getMissingAndRedeemableDinitos,
    _setCartItemState,
    _setDinitosToOperate,
  };
};
