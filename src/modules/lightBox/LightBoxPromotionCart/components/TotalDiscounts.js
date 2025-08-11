import React from 'react';
import { DinoSpacer, DinoText } from '../../../../components';
import { View } from 'react-native';
import { styles } from '../LightBoxPromotionCart.style';

const getAmountInString = (discount = '') => {
  const getStringAmout = discount?.split(' ')[0].replace(/,/g, '.');
  const amountFloat = parseFloat(getStringAmout);

  return isNaN(amountFloat) ? '' : amountFloat;
};

export const TotalDiscounts = ({ dataPromotion = [] }) => {
  const amountsArray = dataPromotion?.map(({ discount }) =>
    getAmountInString(discount),
  );

  const sumAmounts = amountsArray.reduce(
    (prevValue, currentValue) => prevValue + currentValue,
    0,
  );

  const floatSumAmounts = sumAmounts.toFixed(2);

  const totalToStringWithComma = String(floatSumAmounts)
    .split(' ')[0]
    .replace('.', ',');

  const hasSumAmount = Boolean(floatSumAmounts);

  const hasContent = dataPromotion.length && hasSumAmount;

  return (
    hasContent && (
      <>
        <DinoSpacer />
        <View style={styles.totalDiscountsContainer}>
          <DinoText fontWeight="600"> Total:</DinoText>
          <DinoText fontWeight="600">-{totalToStringWithComma} €</DinoText>
        </View>
      </>
    )
  );
};
