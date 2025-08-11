import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { localAssets } from '../../../../resources/assets/assets';
import { DinoText } from '../../../../components';
import Color from '../../../../resources/values/Color';
import { Style } from '../../../../resources/styles';

export const CustomHeader = ({
  configImgUri = undefined,
  configTitle = 'RASCA Y ¡GANA!',
}) => {
  return (
    <View style={styles.headerContainer}>
      <Image
        source={
          configImgUri ? { uri: configImgUri } : localAssets.icScratchGreen
        }
        style={styles.imgStyle}
      />
      <DinoText center size="h2" fontWeight="700" color={Color.primary}>
        {configTitle}
      </DinoText>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: '100%',
    alignItems: 'center',
    maxHeight: '30%',
  },
  imgStyle: {
    width: Style.UNIT * 3.5,
    height: Style.UNIT * 2.8,
  },
});
