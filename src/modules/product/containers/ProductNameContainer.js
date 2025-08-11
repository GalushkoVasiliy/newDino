import React, {Component} from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
// Actions
import {
  getOldPriceIfExistsSpecialPrice,
  getProductName,
  getProductPrice,
  getProductPriceSpecial,
  getPromotionDescription
} from 'modules/product/ProductActions';
// Resources
import {strings} from 'resources/locales/i18n';
import {Forms, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


class ProductNameContainer extends Component {

  render() {
    return this.renderView();
  }

  renderView() {
    const { data, blackFridayStore }             = this.props;
    const name                 = getProductName(data);
    const oldPrice             = getProductPrice(data);
    const specialPrice         = getProductPriceSpecial(data);
    const PromotionDescription = getPromotionDescription(data);
    const showOldPrice         = getOldPriceIfExistsSpecialPrice(oldPrice, specialPrice);

    const showPromotion  = PromotionDescription && PromotionDescription.length > 0
      ? <View style={[styles.containerOffer, styles.containerPromotion]}>
          <Text style={[
            Texts.productPrice,
            Texts.textColorWhite,
            { fontSize: Style.FONT_SIZE_SMALLER }]}
          >
            {PromotionDescription}
          </Text>
        </View>
      : <View/>;

    const showOffer = showOldPrice
      ? <View style={[styles.containerOffer, styles.containerPromotion, {width: "20%"}]}>
          <Text
            style={[Texts.productPrice, Texts.textColorWhite, { fontSize: Style.FONT_SIZE_SMALLER }]}
            numberOfLines={1}
          >
            {strings('product.offer')}
          </Text>
        </View>
      : <View/>;

    return (
      <View style={[styles.container]}>
        <View style={ Forms.width12} >
          {/* Promotion */}
          <View>
            {showOffer}
            {showPromotion}
          </View>
          {/* Product name */}
          <Text style={ [Texts.titleBig, {color: blackFridayStore ?  Color.black : Color.primary}, styles.title] }>
            {name}
          </Text>
        </View>
      </View>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
  },
  containerPromotion: {
    backgroundColor: Color.redError,
  },
  containerOffer: {
    justifyContent:'center',
    alignItems:'center',
    padding: Style.PADDING_LESS2,
    marginTop: Style.PADDING_LESS2,
    marginBottom: Style.PADDING_LESS2,
    borderRadius: 3,
  },
  title: {
    fontWeight: 'bold',
  }
});

const mapStateToProps = ({ ProductReducer, AppReducer }) => {
  const { blackFridayStore } = AppReducer;
  const { data, isLoading } = ProductReducer;
  return { blackFridayStore, data, isLoading };
};

export default connect(mapStateToProps, null)(ProductNameContainer);
