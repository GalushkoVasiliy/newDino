import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Actions
import {getOldPriceIfExistsSpecialPrice} from 'modules/product/ProductActions';

// Components
import {AsyncImage} from 'components';

// Managers
import {MeasureUnit} from 'modules/product/managers/AttributeTypes';

// Resources
import {localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


const OrderItem = (props) => {
  const {
    customOptions,
    image,
    title,
    measureUnit,
    price,
    quantity,
    quantityLabel,
    rowTotal,
    specialPrice,
    onPress
  } = props;

  const showOldPrice = getOldPriceIfExistsSpecialPrice(price, specialPrice);

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.containerContent}>
        {/* Product image */}
        <View style={styles.containerImage}>
          <AsyncImage
            source={{ uri: image }}
            resizeMode={'contain'}
            placeholderColor={Color.white}
            placeholderImage={localAssets.imgPlaceholder}
            style={styles.imageProduct}
          />
        </View>
        {/* Product info */}
        <View style={styles.containerInfo}>
          {/* Product name */}
          <View style={styles.containerProductName}>
            <Text style={ [Texts.productTitle, styles.textTitle] } numberOfLines={3}>
              {title}
            </Text>
          </View>
          {/* Product price and quantity */}
          <View style={styles.containerProductPriceAndQuantity}>
            <View style={styles.containerProductPrice}>
              {/* Price */}
              <Text style={ [Texts.productOldPrice, styles.textPriceOld] } numberOfLines={1}>
                {showOldPrice}
              </Text>
              {/* Special Price */}
              <Text style={[Texts.productPrice, Texts.textColorPrimary, styles.textPrice]} numberOfLines={1}>
                {specialPrice ? specialPrice : price}
              </Text>
            </View>
            <View style={styles.containerProductQuantity}>
              {/* Quantity */}
              <Text style={ [Texts.productPrice, Texts.textColorPrimary, Texts.alignCenter] }>
                {
                  customOptions && customOptions.length > 0 || measureUnit === MeasureUnit.KG
                    ? quantityLabel
                    : strings('cart.unit', { qty: quantity })
                }
              </Text>
            </View>
            <View style={styles.containerProductPriceRow}>
              {/* Total */}
              <Text style={ [Texts.productPrice, Texts.textColorPrice, Texts.alignRight] }>
                {rowTotal}
              </Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const height = 100;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    height: height,
    paddingTop: Style.PADDING_LESS5,
    paddingBottom: Style.PADDING_LESS5,
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
  },
  containerContent: {
    flex: 1,
    flexDirection: 'row',
  },
  containerImage: {
    flex: 0.2,
    justifyContent: 'center',
  },
  containerInfo: {
    flex: 0.8,
  },
  containerProductName: {
    flex: 1,
    justifyContent: 'flex-start',
    paddingTop: Style.PADDING_LESS4,
    paddingLeft: Style.PADDING_LESS4,
    paddingRight: Style.PADDING_LESS4,
  },
  containerProductPrice: {
    flex: 0.4,
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: Style.PADDING_LESS4,
  },
  containerProductQuantity: {
    flex: 0.3,
    justifyContent: 'flex-end',
    padding: Style.PADDING_LESS4,
  },
  containerProductPriceAndQuantity: {
    flexDirection: 'row'
  },
  containerProductPriceRow: {
    flex: 0.3,
    justifyContent: 'flex-end',
    paddingTop: Style.PADDING_LESS4,
    paddingLeft: Style.PADDING_LESS4,
    paddingBottom: Style.PADDING_LESS4,
  },
  imageProduct: {
    width: '100%',
    height: '100%',
  },
  textPrice: {
    paddingRight: Style.PADDING_LESS4,
  },
  textPriceOld: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.gray,
    fontWeight: 'normal',
    paddingRight: Style.PADDING_LESS6,
  },
  textTitle: {
    fontSize: Style.FONT_SIZE_SMALL,
  },
});

export default OrderItem;