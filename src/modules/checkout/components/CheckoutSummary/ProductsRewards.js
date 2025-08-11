import React from 'react';
import { View } from 'react-native';
import { DinoSpacer, DinoText } from 'components';
import { PERCENTAGE_MAX, RewardType } from 'modules/checkout/utils';
import Color from 'resources/values/Color';
import { summaryStyles } from 'modules/checkout/styles';

const styles = summaryStyles;
const ZERO_EUR = '0,00 €';

export const ProductsRewards = ({
  dinitosRewards = [],
  rewardsPercentage = 0,
}) => {
  return dinitosRewards?.length
    ? dinitosRewards.map(reward => {
        if (reward.type === RewardType.PRODUCT) {
          return (
            <>
              <View style={styles.containerSubtotalProducts}>
                <DinoText color={Color.gray} styles={styles.textRow}>
                  {reward?.cart_text}
                </DinoText>
                {rewardsPercentage === PERCENTAGE_MAX && (
                  <DinoText
                    alignRight
                    color={Color.gray}
                    styles={styles.textRowValue}>
                    {ZERO_EUR}
                  </DinoText>
                )}
              </View>
              <DinoSpacer size={1.5} />
            </>
          );
        }
        return null;
      })
    : null;
};
