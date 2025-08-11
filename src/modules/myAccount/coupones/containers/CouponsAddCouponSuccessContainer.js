import React, { Component } from 'react';
import { Button } from 'react-native-elements';
import { StyleSheet, Text, View, Image } from 'react-native';

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { localAssets } from '../../../../resources/assets/assets';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';

class CouponsAddCouponSuccessContainer extends Component {
  render() {
    return (
      <View style={styles.container}>
        <Image
          source={localAssets.icOk}
          style={styles.icon}
          resizeMode="contain"
        />
        <Text style={[Texts.titleBig, Texts.alignCenter, styles.textTitle]}>
          {strings('coupon.addSuccess')}
        </Text>
        <Button
          title={strings('coupon.goToCoupons')}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            styles.containerButton,
          ]}
          buttonStyle={Buttons.buttonPrimary}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          onPress={() => this._handleViewChange()}
        />
      </View>
    );
  }

  _handleViewChange() {
    const { isOutOfMyAccountStack } = this.props;

    if (isOutOfMyAccountStack) {
      Routing.popTo(Routing.checkout);
      Routing.route(Routing.appliedCoupons);
      return;
    }

    Routing.popTo(Routing.myAccount);
    Routing.route(Routing.myAccountCoupons);
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
    justifyContent: 'center',
    alignItems: 'center',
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
    padding: Style.PADDING,
  },
});

export default CouponsAddCouponSuccessContainer;
