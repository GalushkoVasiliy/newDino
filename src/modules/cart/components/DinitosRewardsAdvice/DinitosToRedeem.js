import React from 'react';
import { View } from 'react-native';
import { DinoText } from 'components';
import { InfoWrapper } from '../InfoWrapper';
import { IconInfoWrapper } from '../IconInfoWrapper';
import { strings } from 'resources/locales/i18n';
import Color from 'resources/values/Color';
import { getDinitosText } from 'modules/cart/utils';
import { RewardsText } from './RewardsText';
import { styles } from './commonWrapper.style';

export const DinitosToRedeem = ({
  dinitosToRedeem = [],
  totalDinitos = 0,
  useText = '',
}) => {
  const totalDinitosText = getDinitosText({ totalDinitos });
  return dinitosToRedeem?.length && totalDinitosText ? (
    <InfoWrapper wrapperStyle={styles.borderAdvice}>
      <IconInfoWrapper>
        <View style={styles.textContainer}>
          <DinoText>
            {strings('cart.rewards.youHave')}{' '}
            <DinoText color={Color.second} fontWeight="600">
              {totalDinitosText}.
            </DinoText>{' '}
            <DinoText>{useText} </DinoText>
            {dinitosToRedeem.map((reward, index) => (
              <RewardsText
                key={`${reward.id} ${reward.cart_text}`}
                reward={reward}
                index={index}
                arrLength={dinitosToRedeem.length}
              />
            ))}
          </DinoText>
        </View>
      </IconInfoWrapper>
    </InfoWrapper>
  ) : null;
};
