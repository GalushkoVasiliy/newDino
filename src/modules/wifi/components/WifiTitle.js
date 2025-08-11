import React, {Component} from 'react';
import {Platform, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux'

// Actions
import {getShopName} from 'modules/shopHome/ShopHomeActions';

// Resources
import {strings} from 'resources/locales/i18n';
import {Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class WifiTitle extends Component {

  render() {
    const { shop } = this.props;
    const shopName = getShopName(shop);
    const align    = Platform.OS === 'ios' ? Texts.alignCenter : Texts.alignLeft;

    return (
      <View style={styles.container}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold, align] }>
          {strings('wifi.title')}
        </Text>
          <Text style={ [Texts.textSmall, styles.textSubTitle, align] }>
          {shopName}
        </Text>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    width: '100%'
  },
  textSubTitle: {
    color: Color.secondText
  }
});

const mapStateToProps = ({ShopHomeReducer}) => {
  const {shop} = ShopHomeReducer;
  return {shop}
};

export default connect(mapStateToProps, null)(WifiTitle);