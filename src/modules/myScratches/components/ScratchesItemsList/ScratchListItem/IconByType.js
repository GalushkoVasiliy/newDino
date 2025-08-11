import React from 'react';
import { ScratchType } from './helpers';
import { Image, StyleSheet } from 'react-native';
import { localAssets } from 'resources/assets/assets';
import { Style } from '../../../../../resources/styles';
const IconComponent = {
  [ScratchType.IN_RAFFLE]: localAssets.icInRaffle,
  [ScratchType.NOT_IN_RAFFLE]: localAssets.icNotInRaffle,
};
const IconByType = ({ type = ScratchType.IN_RAFFLE }) => {
  return (
    <Image
      source={IconComponent[type]}
      style={styles.iconStyle}
      resizeMode="contain"
    />
  );
};

const styles = StyleSheet.create({
  iconStyle: {
    width: Style.UNIT * 2.3,
    height: '100%',
  },
});
export default IconByType;
