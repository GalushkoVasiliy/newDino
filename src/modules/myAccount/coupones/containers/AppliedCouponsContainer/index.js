/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from 'react';
import { ScrollView } from 'react-native';
import { connect } from 'react-redux';
import {
  apiGetAppliedCoupons,
  setActiveCoupon,
  apiPostCouponsActivateCoupon,
  setCouponsState,
} from '../../CouponsActions';
import { apiPostCartCoupon } from 'modules/checkout/CheckoutAction';
import { useAppliedCouponsActions } from './hooks';
import { DinoSpacer, Loading } from '../../../../../components';
import { styles } from './AppliedCouponsContainer.styles';
import {
  AppliedCouponsList,
  EmptyAppliedAndNotAppliedList,
  NotAppliedCouponsList,
} from './components';

const AppliedCouponsContainer = props => {
  const {
    isLoadingGetNotAppliedCoupons,
    isLoadingGetAppliedCoupons,
    couponsApplied,
    couponsNotApplied,
    homaiConfig,
  } = props;

  const {
    _apiGetAppliedCoupons,
    _apiGetNotAppliedCoupons,
    _apiPostActiveCoupon,
  } = useAppliedCouponsActions(props);

  const getCoupons = async () => {
    await _apiGetAppliedCoupons();
    await _apiGetNotAppliedCoupons();
  };

  useEffect(() => {
    getCoupons();
  }, []);

  const noCouponsAtAll = !couponsApplied?.length && !couponsNotApplied?.length;

  if (isLoadingGetAppliedCoupons || isLoadingGetNotAppliedCoupons) {
    return <Loading />;
  }

  if (noCouponsAtAll) {
    return <EmptyAppliedAndNotAppliedList />;
  }

  return (
    <ScrollView style={styles.container}>
      <AppliedCouponsList
        couponsApplied={couponsApplied}
        postActiveCoupon={_apiPostActiveCoupon}
        homaiConfig={homaiConfig}
      />
      <DinoSpacer />
      <NotAppliedCouponsList
        couponsNotApplied={couponsNotApplied}
        postActiveCoupon={_apiPostActiveCoupon}
        homaiConfig={homaiConfig}
      />
    </ScrollView>
  );
};

const mapStateToProps = ({ AppReducer, CouponsReducer, UserReducer }) => {
  const { accessToken, storeCode } = UserReducer;
  const { homaiConfig } = AppReducer;
  const {
    couponsApplied,
    couponsNotApplied,
    isLoadingGetNotAppliedCoupons,
    isLoadingGetAppliedCoupons,
  } = CouponsReducer;
  return {
    homaiConfig,
    couponsApplied,
    couponsNotApplied,
    isLoadingGetNotAppliedCoupons,
    isLoadingGetAppliedCoupons,
    accessToken,
    storeCode,
  };
};

const mapStateToPropsAction = {
  apiGetAppliedCoupons,
  setActiveCoupon,
  apiPostCouponsActivateCoupon,
  setCouponsState,
  apiPostCartCoupon,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(AppliedCouponsContainer);
