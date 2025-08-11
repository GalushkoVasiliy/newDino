import React from 'react';
import { View } from 'react-native';
import { EmptyAppliedList } from '../EmptyList';
import { DinoSpacer, DinoText } from '../../../../../../../components';
import { strings } from '../../../../../../../resources/locales/i18n';
import { CouponAppliedItem } from '../CouponAppliedItem';
import { styles } from '../../AppliedCouponsContainer.styles';
import Color from '../../../../../../../resources/values/Color';
import { COUPONS_TYPES } from '../../../../Types';

export const AppliedCouponsList = ({
  couponsApplied = [],
  homaiConfig,
  postActiveCoupon,
}) => {
  return (
    <View>
      <View style={styles.textContainer}>
        <DinoText color={Color.primary} size="h5" fontWeight="600">
          {strings('coupon.appliedCouponsTitle')}
        </DinoText>
        <DinoSpacer />
        <DinoText color={Color.gray}>
          {homaiConfig?.message_applied_coupons_checkout}
        </DinoText>
      </View>

      <DinoSpacer />
      {couponsApplied?.length ? (
        couponsApplied.map(item => (
          <View>
            <CouponAppliedItem
              item={item}
              postActiveCoupon={postActiveCoupon}
              homaiConfig={homaiConfig}
              couponsType={COUPONS_TYPES.APPPLIED}
            />
            <DinoSpacer />
          </View>
        ))
      ) : (
        <View style={styles.textContainer}>
          <EmptyAppliedList />
        </View>
      )}
    </View>
  );
};
