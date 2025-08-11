import React from 'react';
import {
  Dimensions,
  Image,
  TouchableOpacity
} from 'react-native';

const { width } = Dimensions.get('window');

const FloatingButton = (props) => {
  const { backgroundColor, imageIcon, onPress } = props;
  const { buttonStyle, imageStyle } = styles;

  return (
    <TouchableOpacity
      onPress={ onPress }
      style={ [buttonStyle, { backgroundColor: backgroundColor || '#bebebe' }] }
    >
      <Image
        style={ imageStyle }
        source={ imageIcon }
        contain={'contain'}
      />
    </TouchableOpacity>
  );
};

const styles = {

  buttonStyle: {
    width: 60,
    height: 60,
    // position: '',
    alignItems: 'center',
    justifyContent: 'center',
    // bottom: 20,
    // right: 0,
    // left: 0,
    alignSelf: 'center',
    borderRadius: 30,
    marginLeft: 5,
    marginRight: 5,
    //iOS -> Shadow
    shadowOpacity: 0.3,
    shadowRadius: 3,
    shadowOffset: {
      height: 0,
      width: 0
    },
    //Android -> Shadow
    elevation: 1,
  },

  imageStyle: {
    width: 30,
    height: 30,
  }
};

export { FloatingButton };
