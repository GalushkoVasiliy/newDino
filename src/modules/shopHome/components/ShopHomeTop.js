import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import Color from 'resources/values/Color';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';

const ShopHomeTop = (props) => {
  const { isNotification } = props;
  const showNotification = isNotification ? {backgroundColor: Color.primary} : {backgroundColor: Color.third};

  return (
    <View style={styles.container}>
      <View style={[styles.containerCurrentShop, showNotification]}>
        {isNotification ? shopIsLocation(props) : shopIsNotLocation(props)}
      </View>
    </View>
  );
};

const shopIsLocation = (props) => {
  const { shopName } = props;
  return(
    <View>
      <Text style={[Texts.textNormal, Texts.textColorWhite, Texts.alignCenter]}>
        {strings('shopHome.shopHomeTop.buying')}
      </Text>
      <Text style={[Texts.textNormal, Texts.textColorWhite]}>{shopName}</Text>
    </View>
  )
}

const shopIsNotLocation = (props) => {
  const { shopName, onPress, titleButton, showSecondText } = props;

  return(
    <View style={styles.containerShop}>
      <View style={styles.containerShopName}>
        {
          shopName && shopName.length > 0 ? <Text style={[Texts.textNormal,  Texts.textColorWhite, {fontWeight: "600"}]}>{shopName}</Text>
            : <View/>
        }
      </View>
      <TouchableOpacity
        style={styles.containerShopButton}
        onPress={onPress}
      >
        <Text style={[Texts.alignCenter, Texts.textColorWhite]}>
          {titleButton ? titleButton : strings('shopHome.shopHomeTop.changeButton')}
        </Text>
      </TouchableOpacity>
    </View>
  )
}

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
    margin: Style.PADDING_LESS8,
    borderRadius: 5,
    minHeight: 40
  },
  containerShopName: {
    flex: 0.7,
    justifyContent: 'center',
    padding: Style.PADDING_LESS8,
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

export default ShopHomeTop;
