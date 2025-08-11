import React from 'react';
/* Components */
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { DinoText } from '../../../../../components';
/* Resources */
import Color from '../../../../../resources/values/Color';
import Routing from '../../../../../Routing';
import { strings } from '../../../../../resources/locales/i18n';

const dateTextByCouponType = ({
  isCouponDisabled,
  isActive,
  endDate,
  startDate,
  lastUseDate,
}) => {
  if (isCouponDisabled) {
    return lastUseDate
      ? strings('coupon.redeemedOn', { date: lastUseDate })
      : '';
  }
  return isActive
    ? endDate
      ? strings('coupon.validUntil', { date: endDate })
      : ''
    : startDate
    ? strings('coupon.availableFrom', { date: startDate })
    : '';
};

export const CouponFooter = ({
  longDescription,
  name,
  isCouponDisabled,
  isActive,
  endDate,
  startDate,
  lastUseDate,
}) => {
  const dateString = dateTextByCouponType({
    isCouponDisabled,
    isActive,
    endDate,
    startDate,
    lastUseDate,
  });

  const hasDateString = Boolean(dateString);
  const hasLongDescription = Boolean(longDescription);
  return (
    (hasDateString || hasLongDescription) && (
      <View style={styles.footerContainer}>
        {/* Valid date */}
        {hasDateString && (
          <View>
            <DinoText
              size="smaller"
              color={isCouponDisabled ? Color.price : Color.gray}>
              {dateString}
            </DinoText>
          </View>
        )}
        {/* Conditions */}
        {hasLongDescription && (
          <View>
            <TouchableOpacity
              style={styles.conditionsStyle}
              onPress={() =>
                Routing.route(Routing.lightBoxCouponConditions, {
                  title: name,
                  longDescription,
                })
              }>
              <DinoText size="smaller" color={Color.gray} underline center>
                {strings('coupon.moreInformation').toUpperCase()}
              </DinoText>
            </TouchableOpacity>
          </View>
        )}
      </View>
    )
  );
};

const styles = StyleSheet.create({
  conditionsStyle: {
    paddingTop: 0,
    paddingBottom: 0,
    maxWidth: 160,
  },
  footerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
});
