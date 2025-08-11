import React from 'react';
import { View, TouchableOpacity, Image } from 'react-native';
import { localAssets } from '@assets/assets';
import { DinoText } from '../../../../components';
import Color from '../../../../resources/values/Color';
import { strings } from '../../../../resources/locales/i18n';
import { styles } from '../LightBoxPromotionCart.style';

export const HeaderBox = ({ onClose }) => {
  return (
    <View style={styles.headerBoxContainer}>
      <TouchableOpacity onPress={onClose} style={styles.headerLeftComponent}>
        <Image source={localAssets.icClose} style={styles.buttonClose} />
      </TouchableOpacity>

      <View style={styles.headerRightComponent}>
        <DinoText color={Color.second} center size="h4" fontWeight="800">
          {strings('title.promotion')}
        </DinoText>
      </View>
    </View>
  );
};
