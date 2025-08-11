import React from 'react'
import {
  Image,
  StyleSheet,
  Dimensions,
  View
} from 'react-native'

const window = Dimensions.get('window');
let wReducer = 0.5;

const LoginBanner = ({ source, reducerHeight }) => {
  wReducer = (reducerHeight) ? reducerHeight : 0.5;

  return (
    <View style={ styles.container }>
      <Image
        source={ source }
        style={ dynamicSize() }
        resizeMode={'contain'}
      />
    </View>
  );
};

const dynamicSize = () => {
  return({
    width: window.width,
    height: window.width * wReducer,
    alignSelf: 'center'
  });
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 10,
  },
  // image: {
  //   width: window.width,
  //   height: window.width * 0.8 * wReducer,
  //   // width: window.width * 0.6,
  //   // height: window.width * 0.6 * 0.45,
  //   alignSelf: 'center'
  // }
});

export default LoginBanner;
