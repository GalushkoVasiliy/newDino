import React from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
} from 'react-native';
// Resources
import {Style} from '../resources/styles';
import {localAssets} from '../resources/assets/assets';
import Color from '../resources/values/Color';
import Routing from '../Routing';


const FloatingCloseButton = (props) => {
  const { containerStyle, imageStyle, image, onPress } = props;
  return (
    <TouchableOpacity
      style={ [styles.containerCloseButton, containerStyle] }
      onPress={ () => onPress ? onPress() : Routing.pop() }
    >
      <Image
        style={ [styles.closeButton, imageStyle] }
        source={image || localAssets.icClose}
        resizeMode={'contain'}
      />
    </TouchableOpacity>
  );
};

const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 30,
    zIndex: 2
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  },
});

export { FloatingCloseButton };
