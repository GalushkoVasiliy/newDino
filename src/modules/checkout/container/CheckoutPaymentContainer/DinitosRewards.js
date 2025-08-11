/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';

/* Components */
import { View } from 'react-native';
import { DinitosSelection } from 'modules/checkout/components';
import { DinoSpacer, DinoText, Loading } from 'components';

/* Actions */
import {
  apiGetDinitosReward,
  apiGetTotalDinitosInCheckout,
  setCheckoutState,
} from 'modules/checkout/CheckoutAction';
import { apiGetDinitiosAboutToExpire } from 'modules/myAccount/dinitosAccumulation/redux';
/* Resources */
import { connect } from 'react-redux';
import { useRewardsActions } from 'modules/checkout/hooks';
import Color from 'resources/values/Color';
import { paymentStyles } from 'modules/checkout/styles';
import { strings } from 'resources/locales/i18n';
import { setCmsState } from 'modules/cms/CmsActions';
import { AboutToExpireComponent } from 'modules/myAccount/dinitosAccumulation/components';

const styles = paymentStyles;
const DinitosRewards = props => {
  const {
    rewardText,
    rewards,
    rewardsCurrentSelection,
    dinitosAccumulatedEnabled,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
    totalDinitosUpdated,
    isLoadingAboutToExpireData,
    aboutToExpireData,
  } = props;

  const { _setCurrentRewards, _getAndUpdateRewardsData, _setCmsState } =
    useRewardsActions(props);

  useEffect(() => {
    if (dinitosAccumulatedEnabled) {
      _getAndUpdateRewardsData();
    }
  }, []);

  if (
    isLoadingRewards ||
    isLoadingTotalDinitosInCheckout ||
    isLoadingAboutToExpireData
  ) {
    return (
      <View style={styles.loaderContainer}>
        <Loading color={Color.primary} />
      </View>
    );
  }
  if (!dinitosAccumulatedEnabled || !rewards?.length) {
    return null;
  }
  return (
    <View>
      <DinoSpacer />
      <DinoText color={Color.second} fontWeight="800" size="h5">
        {rewardText?.main_title}
      </DinoText>
      <DinoSpacer />

      {/* About to expire block */}
      <AboutToExpireComponent
        isLoadingAboutToExpireData={isLoadingAboutToExpireData}
        aboutToExpireText={rewardText?.text_to_expire}
        dinitosQty={aboutToExpireData?.available_dinitos}
        dateToExpire={aboutToExpireData?.expiration_date}
        cmsBlockId={rewardText?.cms_block_id}
        urlTextOnboarding={rewardText?.text_url}
        setCmsState={_setCmsState}
      />

      {/* Available dinitos */}
      <DinoText color={Color.primary}>
        {strings('checkout.rewards.available', { qty: totalDinitosUpdated })}
      </DinoText>
      <DinoSpacer />

      {/* Dinitos rewards selector */}
      <DinitosSelection
        rewards={rewards}
        selectedRewards={rewardsCurrentSelection}
        onUpdateSelectedRewards={_setCurrentRewards}
        descriptionText={rewardText?.reward_value_text}
        totalDinitosQty={totalDinitosUpdated}
        missingDinitosDescription={rewardText?.missing_digits_text}
      />
    </View>
  );
};

const mapStateToProps = ({
  AppReducer,
  CartReducer,
  CheckoutReducer,
  MyDinitosReducer,
}) => {
  const { cart } = CartReducer;
  const { dinitosAccumulatedEnabled, rewardText } = AppReducer;
  const {
    rewards,
    totalDinitosInCheckout,
    totalDinitosUpdated,
    rewardsCurrentSelection,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
  } = CheckoutReducer;
  const { isLoadingAboutToExpireData, aboutToExpireData } = MyDinitosReducer;

  return {
    rewardsOnCart: cart?.dinitos_rewards_quote || [],
    rewardsCurrentSelection,
    rewards,
    rewardText,
    totalDinitosInCheckout: Number(totalDinitosInCheckout),
    totalDinitosUpdated: Number(totalDinitosUpdated),
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
    dinitosAccumulatedEnabled,
    isLoadingAboutToExpireData,
    aboutToExpireData,
  };
};

const mapDispatchToProps = {
  apiGetDinitosReward,
  apiGetTotalDinitosInCheckout,
  setCheckoutState,
  apiGetDinitiosAboutToExpire,
  setCmsState,
};

export default connect(mapStateToProps, mapDispatchToProps)(DinitosRewards);
