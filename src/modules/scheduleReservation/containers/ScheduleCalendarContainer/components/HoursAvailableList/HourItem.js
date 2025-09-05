import React, { useMemo } from 'react';
import { DinoSpacer, DinoText } from '../../../../../../components';
import Color from '../../../../../../resources/values/Color';
import { styles } from '../../ScheduleCalendarContainer.style';
import { TouchableOpacity, View } from 'react-native';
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
  const isSelected = useMemo(() => {
    if (selectHours === undefined) return false;
    return item.date === selectHours.date && item.id === selectHours.id;
  }, [item.date, item.id, selectHours]);

  const { buttonStyle, textStyle, priceTextColor } = useMemo(() => {
    const baseStyles = {
      buttonStyle: isSelected ? styles.buttonPrimary : styles.buttonWhitePrimaryBorder,
      textStyle: isSelected ? Color.white : Color.black,
      priceTextColor: isSelected ? Color.white : Color.primary,
    };

    if (blackFridayStore) {
      return {
        buttonStyle: isSelected ? styles.buttonPrimaryBlackFriday : styles.buttonWhiteBlackBorder,
        textStyle: Color.black,
        priceTextColor: isSelected ? Color.white : Color.black,
      };
    }

    return baseStyles;
  }, [isSelected, blackFridayStore]);

  const currentPrice = useMemo(() => {
    const { isDinitosFree = false } = shippingGeneralPrice;
    
    if (isDinitosFree) {
      return shippingGeneralPrice?.price;
    }
    
    return getSpecialPriceOrGeneralPrice({
      generalPrice: shippingGeneralPrice,
      specialPrice: item?.special_price,
    });
  }, [shippingGeneralPrice, item?.special_price]);

  const buttonTitle = useMemo(() => (
    <View style={styles.customButtonHourTextContainer}>
      <DinoText
        styles={[styles.customButtonHourText, { color: priceTextColor }]}
        size="h5"
        color={textStyle}
      >
        {`${item.start_time} - ${item.end_time}`}
      </DinoText>
      {showShippingPrice && Boolean(currentPrice) && (
        <>
          <DinoSpacer size={0.2} />
          <DinoText fontWeight="500" size="h5" color={priceTextColor}>
            {currentPrice}
          </DinoText>
        </>
      )}
    </View>
  ), [item.start_time, item.end_time, priceTextColor, textStyle, showShippingPrice, currentPrice]);

  const buttonStyles = useMemo(() => [
    buttonStyle,
    styles.buttonHours
  ], [buttonStyle]);

  return (
    <TouchableOpacity
      style={[buttonStyles, isSelected && {backgroundColor: '#1C752C'}, {justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10}]}
      onPress={() => onPressHours(item, index)}
      disabled={!item.available}>
      {buttonTitle}
    </TouchableOpacity>
  );
};

export default React.memo(HourItem);
