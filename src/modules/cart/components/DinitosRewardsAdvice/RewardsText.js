import { DinoText } from 'components';
import React from 'react';
import { strings } from 'resources/locales/i18n';

export const RewardsText = ({ reward, index, arrLength = 0 }) => {
  const penultimatePostition = arrLength - 2;
  const nestingValue = strings('cart.rewards.or');
  const commaSeparator = index !== arrLength - 1 ? ', ' : '';
  return (
    <DinoText>
      {reward.cart_text}
      {index === penultimatePostition ? ` ${nestingValue} ` : commaSeparator}
    </DinoText>
  );
};
