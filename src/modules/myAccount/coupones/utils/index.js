import { COUPONS_TYPES } from '../Types';

export const returnCurrentCouponsData = ({
  couponsActiveData,
  couponsApplied,
  couponsNotApplied,
  couponsType,
}) => {
  switch (couponsType) {
    case COUPONS_TYPES.ACTIVE:
      return couponsActiveData;
    case COUPONS_TYPES.APPPLIED:
      return couponsApplied;
    case COUPONS_TYPES.NOT_APPLIED:
      return couponsNotApplied;
  }
};
