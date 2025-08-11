import React from 'react';
import { Image } from 'react-native';
import { DinoButton } from 'components';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { getAsset } from 'resources/assets/assets';
import Color from 'resources/values/Color';

const assets = getAsset();
const ArrowDown = ({ isActive }) => {
  return (
    <Image
      style={[
        styles.imageIcon,
        { tintColor: isActive ? Color.white : Color.primary },
      ]}
      source={assets['arrow-down']}
      resizeMode={'contain'}
    />
  );
};

export const FilterComponent = ({
  filterName,
  onPressFilter = () => {},
  fullWidth = false,
  isActive = false,
}) => {
  return (
    <DinoButton
      fullWidth={fullWidth}
      type={isActive ? 'fulfilled' : 'outlined'}
      buttonText={filterName}
      onPress={onPressFilter}
      iconRight={<ArrowDown isActive={isActive} />}
      buttonStyle={styles.filterComponentStyle}
    />
  );
};
