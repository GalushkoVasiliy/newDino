import React, { Component } from 'react';
import { Button } from 'react-native-elements';
import { StyleSheet, Text, View, FlatList, Platform, TouchableOpacity, Image } from 'react-native';

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { localAssets } from '../../../../resources/assets/assets'
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';



class WalletAddCardSuccessContainer extends Component {
  render() {
    return (

      <View style={styles.container}>
        <Image source={localAssets.icOk} style={styles.icon} resizeMode='contain' />
        <Text style={[Texts.titleBig, Texts.alignCenter, styles.textTitle]}>{strings('wallet.addSuccess')}</Text>
        <Button
          title={strings('wallet.goToMyCards')}
          containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerButton]}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          onPress={() => this._handleViewChange()}
        />
      </View>
    )
  }

  _handleViewChange() {
    Routing.popTo(Routing.myAccountWallet);
    Routing.route(Routing.myAccountWalletMyCardList)
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerButton: {
    marginTop: 20,
    marginBottom: 30,
  },
  icon: {
    width: 65,
    height: 65,
  },
  textTitle: {
    color: Color.second,
    padding: Style.PADDING
  },
});


export default WalletAddCardSuccessContainer;
