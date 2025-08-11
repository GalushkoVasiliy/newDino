/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import {
  DinitosMissingToRedeem,
  DinitosToRedeem,
  Loader,
} from 'modules/cart/components';

import { setCartItemState } from 'modules/cart/CartActions';
import { useRewardsInfoActions } from 'modules/cart/hooks';
import { connect } from 'react-redux';
import { DinoSpacer, PaddingContainer } from 'components';

export const DinitosRewardsAdvice = props => {
  const {
    rewardText,
    totalDinitosUpdated,
    dinitosToRedeem,
    dinitosMissingToRedeem,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
    rewards,
  } = props;

  const { _setDinitosToOperate } = useRewardsInfoActions(props);

  useEffect(() => {
    if (rewards?.length) {
      _setDinitosToOperate();
    }
  }, [rewards, totalDinitosUpdated]);

  if (isLoadingRewards || isLoadingTotalDinitosInCheckout) {
    return <Loader />;
  }

  if (!rewards?.length) {
    return null;
  }

  return (
    <PaddingContainer>
      <DinitosToRedeem
        dinitosToRedeem={dinitosToRedeem}
        totalDinitos={totalDinitosUpdated}
        useText={rewardText?.dinitos_use_text}
      />
      {Boolean(dinitosToRedeem?.length) &&
        Boolean(dinitosMissingToRedeem?.length) && <DinoSpacer size={0.8} />}
      <DinitosMissingToRedeem
        leftText={rewardText?.dinitos_left_text}
        couldGetText={rewardText?.dinitos_achieve_text}
        dinitosMissingToRedeem={dinitosMissingToRedeem}
        totalDinitosQuote={totalDinitosUpdated}
      />
    </PaddingContainer>
  );
};

const mapStateToProps = ({ CartReducer, AppReducer, CheckoutReducer }) => {
  const { dinitosToRedeem, dinitosMissingToRedeem } = CartReducer;
  const { rewardText, excludeSelectedRewards } = AppReducer;
  const { isLoadingRewards, isLoadingTotalDinitosInCheckout } = CheckoutReducer;

  return {
    excludeSelectedRewards,
    rewardText,
    dinitosToRedeem,
    dinitosMissingToRedeem,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
  };
};

const mapDispatchToProps = {
  setCartItemState,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(DinitosRewardsAdvice);
