import React from 'react';
import { Button } from 'react-native-elements';
import { DinoSpacer, DinoText } from '../../../../../../components';
import Color from '../../../../../../resources/values/Color';
import { styles } from '../../ScheduleCalendarContainer.style';
import { View } from 'react-native';
import { getSpecialPriceOrGeneralPrice } from '../../utils';

const HourItem = ({
  item,
  blackFridayStore,
  onPressHours,
  selectHours,
  index,
  showShippingPrice,
  shippingGeneralPrice = { price: '', cost: '' },
}) => {
  let isSelect = false;

  if (selectHours !== undefined) {
    isSelect = item.date === selectHours.date && item.id === selectHours.id;
  }

  let buttonStyle = isSelect
    ? styles.buttonPrimary
    : styles.buttonWhitePrimaryBorder;
  let textStyle = isSelect ? Color.white : Color.black;

  let priceTextColor = isSelect ? Color.white : Color.primary;
  if (blackFridayStore) {
    buttonStyle = isSelect
      ? styles.buttonPrimaryBlackFriday
      : styles.buttonWhiteBlackBorder;
    textStyle = isSelect ? Color.black : Color.black;
    priceTextColor = isSelect ? Color.white : Color.black;
  }

  const { isDinitosFree = false } = shippingGeneralPrice;
  const currentPrice = isDinitosFree
    ? shippingGeneralPrice?.price
    : getSpecialPriceOrGeneralPrice({
        generalPrice: shippingGeneralPrice,
        specialPrice: item?.special_price,
      });

  return (
    <Button
      title={
        <View style={styles.customButtonHourTextContainer}>
          <DinoText
            styles={styles.customButtonHourText}
            size={'h5'}
            color={
              textStyle
            }>{`${item.start_time} - ${item.end_time}`}</DinoText>
          {showShippingPrice && Boolean(currentPrice) && (
            <>
              <DinoSpacer size={0.2} />
              <DinoText fontWeight="500" size={'h5'} color={priceTextColor}>
                {currentPrice}
              </DinoText>
            </>
          )}
        </View>
      }
      containerViewStyle={styles.containerButtonHours}
      buttonStyle={[buttonStyle, styles.buttonHours]}
      onPress={() => onPressHours(item, index)}
      disabled={!item.available}
    />
  );
};

export default HourItem;
