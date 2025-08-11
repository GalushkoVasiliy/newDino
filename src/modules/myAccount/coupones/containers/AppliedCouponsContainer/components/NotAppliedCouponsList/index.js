import React from 'react';
import { View } from 'react-native';
import { EmptyNotAppliedList } from '../EmptyList';
import { CouponAppliedItem } from '../CouponAppliedItem';
import { DinoSpacer, DinoText } from '../../../../../../../components';
import { strings } from '../../../../../../../resources/locales/i18n';
import Color from '../../../../../../../resources/values/Color';
import { styles } from '../../AppliedCouponsContainer.styles';
import { COUPONS_TYPES } from '../../../../Types';

export const NotAppliedCouponsList = ({
  couponsNotApplied,
  homaiConfig,
  postActiveCoupon,
}) => {
  return (
    <View>
      <View style={styles.textContainer}>
        <DinoText color={Color.primary} size="h5" fontWeight="600">
          {strings('coupon.notAppliedTitle')}
        </DinoText>
      </View>
      <DinoSpacer />
      {couponsNotApplied?.length ? (
        couponsNotApplied.map(item => (
          <View>
            <CouponAppliedItem
              item={item}
              postActiveCoupon={postActiveCoupon}
              homaiConfig={homaiConfig}
              couponsType={COUPONS_TYPES.NOT_APPLIED}
            />
            <DinoSpacer />
          </View>
        ))
      ) : (
        <View style={styles.textContainer}>
          <EmptyNotAppliedList />
        </View>
      )}
      <DinoSpacer size={2} />
    </View>
  );
};
