import React from 'react';
import { View } from 'react-native';
import { DinoText } from '../../../../components';
import Color from '../../../../resources/values/Color';
import { styles } from '../LightBoxPromotionCart.style';

export const PromotionAppliedItem = ({ item }) => {
  return (
    <View style={styles.containerItem}>
      <View style={styles.promotionItemStyles}>
        <DinoText>{item.name}</DinoText>
      </View>

      <View>
        <DinoText color={Color.gray}>-{item.discount}</DinoText>
      </View>
    </View>
  );
};
