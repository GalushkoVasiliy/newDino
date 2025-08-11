import React from 'react';
/* Components */
import { View } from 'react-native';
import { AsyncImage, DinoSpacer, DinoText } from '../../../../../components';
import { CouponCustomText } from './CouponCustomText';
import { SwitchOrLockIcon } from './SwitchOrLockIcon';
import { CouponFooter } from './CouponFooter';
/* Resources */
import Color from '../../../../../resources/values/Color';
import { styles } from './CouponStyles.style';

export const CouponItemCard = ({
  isCouponDisabled = false,
  name = '',
  sortDescription = '',
  longDescription = '',
  image,
  endDate,
  code,
  active,
  balance,
  realm,
  lastUseDate,
  startDate,
  isActive,
  onPressSwitch,
  defaultImage,
}) => {
  return (
    <View style={styles.containerItem}>
      {/* Coupon text for valid on shop and/or online */}
      {realm && (
        <View style={styles.realmBadge}>
          <DinoText size="small" color={Color.white} fontWeight="700">
            {realm}
          </DinoText>
        </View>
      )}
      {/* Coupon image */}
      {(image || defaultImage) && (
        <View>
          <AsyncImage
            style={styles.image}
            source={{
              uri: image ? image : 'none',
            }}
            placeholderImage={{ uri: defaultImage }}
            resizeMode={'contain'}
          />
        </View>
      )}
      {/* Coupon content */}
      <View style={styles.couponContenStyle}>
        {/* Coupon value */}
        <View style={styles.balanceBadge}>
          <CouponCustomText
            isCouponDisabled={isCouponDisabled}
            size="h5"
            fontWeight="700">
            {balance}
          </CouponCustomText>
        </View>

        <DinoSpacer size={0.8} />

        {/* Coupon title and icon */}
        <View style={styles.titleAndIconContainer}>
          <View style={styles.titleStyle}>
            <CouponCustomText
              isCouponDisabled={isCouponDisabled}
              fontWeight="700">
              {name}
            </CouponCustomText>
          </View>
          {!isCouponDisabled && (
            <SwitchOrLockIcon
              isActive={isActive}
              onPressSwitch={onPressSwitch}
              active={active}
            />
          )}
        </View>
        <DinoSpacer size={isCouponDisabled ? 1.5 : 0.5} />
        {/* Footer */}
        <CouponFooter
          longDescription={longDescription}
          name={name}
          isCouponDisabled={isCouponDisabled}
          isActive={isActive}
          endDate={endDate}
          startDate={startDate}
          lastUseDate={lastUseDate}
        />
      </View>
    </View>
  );
};
