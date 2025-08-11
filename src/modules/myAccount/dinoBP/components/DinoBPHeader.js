import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import Color from 'resources/values/Color';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';

const DinoBpHeader = (props) => {
  const { isNotification, shopName, onPress } = props;


  return (
    <View style={styles.container}>
      <View style={[styles.containerCurrentShop, {backgroundColor: Color.third}]}>
        <View style={styles.containerShop}>
          <View style={styles.containerShopName}>
            <Text style={[Texts.textNormal,  Texts.textColorWhite, {fontWeight: "800"}]}>{}</Text>
            <Text style={[Texts.textNormal,  Texts.textColorWhite, {fontWeight: "800"}]}/>
          </View>
          <TouchableOpacity
            style={styles.containerShopButton}
            onPress={onPress}
          >
            <Text style={[Texts.alignCenter, Texts.textColorWhite]}>
              {strings('button.remove')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerCurrentShop: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopColor: Color.grayLine,
    borderTopWidth: 1,
  },
  containerShop: {
    flex: 1,
    flexDirection: 'row'
  },
  containerShopButton: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.primary,
    margin: Style.PADDING,
    marginRight: Style.PADDING_LESS8,
    borderRadius: 5
  },
  containerShopName: {
    flex: 0.7,
    justifyContent: 'center',
    //paddingTop: Style.PADDING2,
    //paddingBottom: Style.PADDING2,
    paddingLeft: Style.PADDING
  },
  title: {
    flex: 1,
    padding: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  textTitle: {
    textAlign: 'center',
  },
  textNameShop:{
    color: Color.black,
  },
  textNameShopNotification:{
    textAlign: 'center',
    color: Color.white,
  }
});

export default DinoBpHeader;
