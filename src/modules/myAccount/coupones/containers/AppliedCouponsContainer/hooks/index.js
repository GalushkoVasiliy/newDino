import { COUPONS_TYPES } from '../../../Types';

export const useAppliedCouponsActions = props => {
  const _apiGetAppliedCoupons = async () => {
    await props?.apiGetAppliedCoupons(true, props?.fromCheckout);
    await props?.setCouponsState({
      prop: 'fromCheckout',
      value: props?.fromCheckout,
    });
  };

  const _apiGetNotAppliedCoupons = async () => {
    await props?.apiGetAppliedCoupons(false, props?.fromCheckout);
    await props?.setCouponsState({
      prop: 'fromCheckout',
      value: props?.fromCheckout,
    });
  };
  const _apiPostCartCoupon = (couponCode, removeCoupon) => {
    console.log('inpostcheckout');
    props?.apiPostCartCoupon(props, couponCode, removeCoupon);
  };

  const _apiPostActiveCoupon = (
    couponNumber,
    activateStatus,
    isMagentoCoupon,
    couponsType = COUPONS_TYPES.APPPLIED,
  ) => {
    props?.setActiveCoupon({
      couponNumber,
      activateStatus,
      couponsType,
    });

    if (isMagentoCoupon) {
      const deleteCoupon = !activateStatus; //* If magento coupon is disabled (false), we delete it (true)
      _apiPostCartCoupon(couponNumber, deleteCoupon);
      return;
    }
    props?.apiPostCouponsActivateCoupon(
      couponNumber,
      activateStatus,
      couponsType,
    );
  };

  return {
    _apiGetAppliedCoupons,
    _apiGetNotAppliedCoupons,
    _apiPostActiveCoupon,
  };
};
