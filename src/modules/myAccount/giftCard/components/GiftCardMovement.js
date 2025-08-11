import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
// Resources
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


const GiftCardMovement = (props) => {
  const { amount, date, id, name } = props;

  return (
    <View style={styles.containerItem}>
      <View style={styles.containerItemLeft}>
        <Text style={ [Texts.textSmall, Texts.textColorBlack, Texts.textFontWeightBold] }>{name}</Text>
        <Text style={ [Texts.textSmall, Texts.textColorGray] }>{id}</Text>
        <Text style={ [Texts.textSmall, Texts.textColorGray] }>{date}</Text>
      </View>
      <View style={styles.containerItemRight}>
        <Text style={ [Texts.textSmall, Texts.textColorBlack, Texts.alignRight, Texts.textFontWeightBold] }>{amount}</Text>
      </View>
    </View>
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
    flex: 0.8,
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING
  },
  containerItemRight: {
    flex: 0.2,
    alignItems: 'center',
    justifyContent: 'center'
  }
});

export {GiftCardMovement};
