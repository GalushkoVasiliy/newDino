import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles/Style';


const ShopHomeItem = (props) => {
  const { enabled, image, title, message, onPress, showBorder, showBorderTop } = props;
  const imageOpacity    = !enabled ? 0.6 : 1;
  const titleDisabled   = !enabled ? Texts.textColoGrayLine : Texts.textColorBlack;

  const containerDisable = !enabled ? { backgroundColor: Color.grayLineSoft} : {}

  return (
    <TouchableOpacity
      style={[styles.container, containerDisable]}
      onPress={onPress}
      disabled={!enabled}
    >
      <View style={{ flex: 0.4, marginBottom: Style.PADDING, justifyContent: 'center', alignItems: 'center'}}>
        <Image
          style={[styles.imageLogo]}
          source={image}
          opacity={imageOpacity}
          resizeMode={'contain'}
        />
      </View>
      <View style={styles.containerText}>
        <Text style={[Texts.textNormal, titleDisabled, Texts.alignCenter, {fontWeight: '700',}]}>
          {title}
        </Text >
      </View>
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
  container: {
    flex:1,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: Style.PADDING_LESS3,
    marginRight: Style.PADDING_LESS3,
    paddingTop: Style.PADDING_LESS3,
    backgroundColor: 'white',
    borderRadius: 10
  },
  containerText: {
    flex: 0.5,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageLogo: {
    marginTop: Style.PADDING,
    width: 60,
    height: 60,
    tintColor: Color.second
  },
});

export default ShopHomeItem;
