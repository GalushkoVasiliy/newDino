import { OPERATIONS, updatedDinitosQty } from 'modules/checkout/utils';

export const useRewardsActions = props => {
  const _setCheckoutState = ({ prop, value }) => {
    props?.setCheckoutState({ prop, value });
  };
  const _getTotalDinitos = async () => {
    await props?.apiGetDinitosReward();
  };

  const _getRewardsData = async () => {
    await props?.apiGetDinitosReward();
    await props?.apiGetTotalDinitosInCheckout();
  };

  const _updateTotalDinitosInCheckout = ({
    dinitosToOperate = 0,
    qtyToUpdate = 0,
    operation = OPERATIONS.SUBS,
  }) => {
    const dinitosUpdated = updatedDinitosQty({
      dinitosQty: dinitosToOperate,
      qtyToUpdate,
      operation,
    });
    _setCheckoutState({
      prop: 'totalDinitosUpdated',
      value: dinitosUpdated,
    });
  };

  const _refreshCurrentSelectedRewards = () => {
    if (props?.rewardsOnCart?.length) {
      _setCheckoutState({
        prop: 'rewardsCurrentSelection',
        value: [...props?.rewardsOnCart],
      });
    }
  };

  const _setCurrentRewards = (reward = {}) => {
    const currentRewards = props?.rewardsCurrentSelection || [];

    if (
      currentRewards?.some(currentReward => currentReward?.id === reward?.id)
    ) {
      let newRewardsArray = [];
      newRewardsArray = currentRewards?.filter(
        currentReward => currentReward?.id !== reward.id,
      );
      _setCheckoutState({
        prop: 'rewardsCurrentSelection',
        value: [...newRewardsArray],
      });

      _updateTotalDinitosInCheckout({
        qtyToUpdate: reward?.dinitos_qty,
        dinitosToOperate: props?.totalDinitosUpdated,
        operation: OPERATIONS.ADD,
      });
      return;
    }

    _setCheckoutState({
      prop: 'rewardsCurrentSelection',
      value: [...props?.rewardsCurrentSelection, reward],
    });
    _updateTotalDinitosInCheckout({
      qtyToUpdate: reward?.dinitos_qty,
      dinitosToOperate: props?.totalDinitosUpdated,
    });
  };

  const _clearData = () => {
    _setCheckoutState({
      prop: 'totalDinitosUpdated',
      value: 0,
    });
    _setCheckoutState({
      prop: 'rewardsCurrentSelection',
      value: [],
    });
  };

  const _getAndUpdateRewardsData = async () => {
    _clearData();

    await props?.apiGetTotalDinitosInCheckout();
    await props?.apiGetDinitiosAboutToExpire();
    await props?.apiGetDinitosReward();

    _refreshCurrentSelectedRewards();
  };

  const _getAndUpdateRewardsForCart = async () => {
    _clearData();
    await props?.apiGetTotalDinitosInCheckout();
    await props?.apiGetDinitosReward(true);
  };

  const _setCmsState = (prop, value) => {
    props?.setCmsState({ prop, value });
  };
  return {
    _getRewardsData,
    _refreshCurrentSelectedRewards,
    _setCurrentRewards,
    _updateTotalDinitosInCheckout,
    _getAndUpdateRewardsData,
    _clearData,
    _getTotalDinitos,
    _setCmsState,
    _getAndUpdateRewardsForCart,
  };
};
