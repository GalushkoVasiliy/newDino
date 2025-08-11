import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {Style, Texts} from 'resources/styles';
import {getAsset} from 'resources/assets/assets';
import Color from 'resources/values/Color';


const DinoBPMovement = (props) => {
  const { amount, date, id, name, onPress } = props;
  const state = {
    assets: getAsset()
  };

  return (
    <TouchableOpacity
      style={styles.containerItem}
      onPress={onPress}
    >
      <View style={styles.containerItemLeft}>
        <Text style={ [Texts.textSmall, Texts.textColorBlack, Texts.textFontWeightBold] }>{name}</Text>
        <Text style={ [Texts.textSmall, Texts.textColorGray] }>{id}</Text>
        <Text style={ [Texts.textSmall, Texts.textColorGray] }>{date}</Text>
      </View>
      <View style={styles.containerItemRight}>
        <Text style={ [Texts.textSmall, Texts.textColorBlack, Texts.alignRight, Texts.textFontWeightBold] }>{amount}</Text>
      </View>
      <View style={styles.containerItemRightArrow}>
        <Image
          style={styles.image}
          source={state.assets['arrow-right']}
          resizeMode={ 'contain' }
        />
      </View>
    </TouchableOpacity>
  )
};

const itemHeight = 100;
const styles = StyleSheet.create({
  containerItem: {
    flex: 1,
    height: itemHeight,
    flexDirection: 'row',
    paddingVertical: Style.PADDING,
    borderBottomWidth: 1,
    borderBottomColor: Color.lightGrey
  },
  containerItemLeft: {
    flex: 0.7,
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING
  },
  containerItemRight: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerItemRightArrow: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    width: 10,
    height: 10,
    tintColor: Color.black
  }
});

export {DinoBPMovement};
