import { DinoText } from 'components';
import { getDinitosText, getSortedAndFilteredArray } from 'modules/cart/utils';
import React from 'react';
import { View } from 'react-native';
import Color from 'resources/values/Color';
import { IconInfoWrapper } from '../IconInfoWrapper';
import { InfoWrapper } from '../InfoWrapper';
import { RewardsText } from './RewardsText';
import { styles } from './commonWrapper.style';

export const DinitosMissingToRedeem = ({
  leftText = '',
  couldGetText = '',
  dinitosMissingToRedeem = [],
  totalDinitosQuote = 0,
}) => {
  const { arr, minValue } = getSortedAndFilteredArray(dinitosMissingToRedeem);

  const missingDinitosText = getDinitosText({
    totalDinitos: Math.abs(minValue - totalDinitosQuote),
  });

  return arr?.length ? (
    <InfoWrapper wrapperStyle={styles.borderAdvice}>
      <IconInfoWrapper>
        <View style={styles.textContainer}>
          <DinoText>
            {leftText}
            <DinoText color={Color.second} fontWeight="600">
              {missingDinitosText}.{' '}
            </DinoText>
            <DinoText>{couldGetText} </DinoText>
            {arr.map((reward, index) => (
              <RewardsText
                key={`${reward.id} ${reward.cart_text}`}
                reward={reward}
                index={index}
                arrLength={arr.length}
              />
            ))}
          </DinoText>
        </View>
      </IconInfoWrapper>
    </InfoWrapper>
  ) : null;
};
