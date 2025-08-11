import React from 'react';
import { DinoText } from '../../../components';
import Color from '../../../resources/values/Color';
import { strings } from '../../../resources/locales/i18n';

const GrayText = ({ styles, children }) => {
  return (
    children?.length && (
      <DinoText styles={styles} color={Color.gray}>
        {children}
      </DinoText>
    )
  );
};

const ClickableText = ({ children, onPressButton = () => {} }) => {
  return (
    children?.length && (
      <DinoText
        onPress={onPressButton}
        color={Color.second}
        fontWeight="600"
        underline>
        {children}
      </DinoText>
    )
  );
};

export const CouponsAppliedSummary = ({
  onPressButton = () => {},
  appliedCoupons = [],
}) => {
  if (!appliedCoupons?.length) {
    return <GrayText>{strings('coupon.noActiveCoupons')}</GrayText>;
  }
  return (
    <GrayText>
      {strings('coupon.phraseSummary.youGot')}{' '}
      <ClickableText onPressButton={onPressButton}>
        {appliedCoupons.length === 1
          ? strings('coupon.phraseSummary.oneCoupon')
          : appliedCoupons.length > 1
          ? strings('coupon.phraseSummary.variousCoupons', {
              qty: appliedCoupons.length,
            })
          : ''}{' '}
      </ClickableText>
      {strings('coupon.phraseSummary.inThisOrder')}
    </GrayText>
  );
};
