import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Button } from '@rneui/themed';

// Components
import { AsyncImage, Loading } from '../../../components';

// Containers
import ProductAttributesContainer from '../../product/containers/ProductAttributesContainer';

// Managers
import { MeasureUnit } from '../../product/managers/AttributeTypes';

// Resources
import { localAssets } from '@assets/assets';
import { strings } from '../../../resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

const CartItem = props => {
  const {
    blackFridayStore,
    image,
    title,
    price,
    customOptions,
    totalPriceProduct,
    measureUnit,
    showUnit,
    loading,
    onPressItem,
  } = props;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.containerContent} onPress={onPressItem}>
        {loading && loading === true && (
          <Loading transparent={true} visible={true} />
        )}

        {/* Product image and info */}
        <View style={styles.containerProduct}>
          {/* Product image */}
          <View style={styles.containerProductImage}>
            <AsyncImage
              source={{ uri: image }}
              resizeMode={'cover'}
              placeholderColor={Color.white}
              placeholderImage={localAssets.imgPlaceholder}
              style={styles.imageProduct}
            />
          </View>

          {/* Product info */}
          <View style={styles.containerProductData}>
            <View style={styles.containerProductInfo}>
              {/* Product name and price */}
              <View style={styles.containerProductNameAndPrice}>
                <View style={styles.containerProductName}>
                  <Text style={[Texts.productTitle]} numberOfLines={3}>
                    {title}
                  </Text>
                </View>
                <View style={styles.containerProductTotalPrice}>
                  <Text
                    style={[
                      Texts.productTitle,
                      styles.textPrice,
                      { color: blackFridayStore ? Color.black : Color.price },
                    ]}
                    numberOfLines={1}>
                    {totalPriceProduct}
                  </Text>
                </View>
              </View>

              {/* Dinitos Promotion */}
              {renderDinitos(props)}
            </View>

            {/* Product price and Product control */}
            <View style={styles.containerProductPriceAndControl}>
              <View style={styles.containerProductPrice}>
                <Text
                  style={[
                    Texts.productTitle,
                    styles.textPrice,
                    { color: blackFridayStore ? Color.black : Color.primary },
                  ]}
                  numberOfLines={1}>
                  {price}
                  {showUnit}
                </Text>
              </View>

              {/* Quantity and Product decrease/increase */}
              <View style={styles.containerProductQuantityAndControl}>
                {(customOptions && customOptions.length > 0) ||
                measureUnit === MeasureUnit.KG
                  ? renderCustomOptions(props)
                  : renderQuantity(props)}
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>

      {/* Configurable options */}
      {renderConfigurableOptions(props)}
    </View>
  );
};

const renderConfigurableOptions = props => {
  //const { loading, productItemId, state, onPressModify, onPressRemove } = props;
  const {
    loading,
    loadingCart,
    productId,
    loadingCustomOptions,
    productItemId,
    state,
    onPressModify,
    onPressRemove,
  } = props;

  if (!state || !state.assets['arrow-up'] || !state.assets['arrow-down']) {
    return null;
  }

  if (state.index === productItemId && loadingCustomOptions) {
    return (
      <View style={styles.containerConfigurableOptions}>
        <Loading visible={true} transparent={true} />
      </View>
    );
  }

  if (state.index === productItemId && state.isOpen) {
    return (
      <View style={styles.containerConfigurableOptions}>
        {onPressRemove ? (
          <View
            style={[
              Forms.width12,
              { alignItems: 'flex-end', justifyContent: 'flex-end' },
            ]}>
            <Text
              onPress={!loadingCart ? onPressRemove : null}
              style={[
                Texts.textColorPrimary,
                { paddingRight: 0, textAlign: 'right', width: '100%' },
              ]}>
              {strings('button.removeArticle')}
            </Text>
          </View>
        ) : (
          <View />
        )}
        <ProductAttributesContainer isCart={true} />
        <Button
          title={strings('button.modify')}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            Forms.width12,
            { marginTop: 0 },
          ]}
          buttonStyle={Buttons.buttonWhitePrimaryBorder}
          textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          color={Color.primary}
          loading={loading}
          onPress={onPressModify}
        />
      </View>
    );
  }

  return <View style={{width: 100, height: 20, backgroundColor:'red'}} />;
};

const renderCustomOptions = props => {
  const {
    state,
    customOptionsLabel,
    onPressCustomOptions,
    productItemId,
    quantityLabel,
  } = props;

  if (!state || !state.assets['arrow-up'] || !state.assets['arrow-down']) {
    return null;
  }

  const image =
    state.index === productItemId && state.isOpen
      ? state.assets['arrow-down']
      : state.assets['arrow-up'];

  return (
    <View style={styles.containerProductCustomOptions}>
      {/* CustomOptions values */}
      <View style={styles.containerProductCustomOptionsValues}>
        <Text
          style={[Texts.productPrice, Texts.alignRight, styles.textQuantity]}
          numberOfLines={1}>
          {customOptionsLabel}
        </Text>
        <Text
          style={[Texts.productPrice, Texts.alignRight, styles.textQuantity]}
          numberOfLines={1}>
          {quantityLabel}
        </Text>
      </View>
      {/* CustomOptions button */}
      <View style={styles.containerProductCustomOptionsButton}>
        <TouchableOpacity
          style={styles.containerProductCustomOptionsArrow}
          onPress={onPressCustomOptions}>
          <Image style={styles.image} source={image} resizeMode={'center'} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const renderDinitos = props => {
  const { dinitos, hasDinitos } = props;

  if (!hasDinitos || !dinitos || dinitos.length === 0) {
    return null;
  }

  let dinitosText;
  if (dinitos >= 100) {
    dinitosText = strings('label.dinitoGrs');
  } else {
    dinitosText = dinitos + ' ' + strings('title.dinitos');
  }

  return (
    <View style={styles.containerProductPromo}>
      <View style={[styles.containerOffer, styles.containerDinitos]}>
        <Text
          style={[
            Texts.navBarDrawer,
            Texts.textColorWhite,
            { fontSize: Style.FONT_SIZE_SMALLER_1 },
          ]}
          numberOfLines={1}>
          {dinitosText}
        </Text>
      </View>
    </View>
  );
};

const renderQuantity = props => {
  const {
    blackFridayStore,
    isRecipe,
    loadingCart,
    state,
    productItemId,
    onPressCustomOptions,
    minOrderQty,
    onPressDecrease,
    onPressIncrease,
    onPressRemove,
    quantity,
  } = props;

  if (!state) {
    return null;
  }

  if (state.isOpen) {
    return (
      <View style={styles.containerProductQuantity}>
        {/* Value */}
        <View style={styles.containerProductQuantityValue}>
          <Text
            style={[
              Texts.productPrice,
              styles.textQuantity,
              { color: blackFridayStore ? Color.black : Color.primary },
            ]}>
            {quantity === '1'
              ? strings('label.unit.one')
              : strings('label.unit.other', { qty: quantity })}
          </Text>
        </View>
        {/* Decrease or Remove button */}
        <View style={styles.containerProductQuantityControl}>
          {minOrderQty === quantity ? (
            onPressRemove !== null ? (
              <TouchableOpacity
                style={styles.containerProductQuantityControlButton}
                onPress={!loadingCart ? onPressRemove : null}>
                <SimpleLineIcons name={'trash'} color={blackFridayStore ? Color.black : Color.primary} size={20} />
              </TouchableOpacity>
            ) : (
              <View />
            )
          ) : (
            <TouchableOpacity
              style={styles.containerProductQuantityControlButton}
              onPress={onPressDecrease}>
              <Text
                style={[
                  styles.textControl,
                  blackFridayStore
                    ? Texts.textColorBlack
                    : Texts.textColorPrimary,
                ]}>
                {'-'}
              </Text>
            </TouchableOpacity>
          )}

          {/* Increase */}
          <TouchableOpacity
            style={styles.containerProductQuantityControlButton}
            onPress={onPressIncrease}>
            <Text
              style={[
                styles.textControl,
                blackFridayStore
                  ? Texts.textColorBlack
                  : Texts.textColorPrimary,
              ]}>
              {'+'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.containerProductCustomOptions}>
      {/* CustomOptions values */}
      <View style={styles.containerProductCustomOptionsValues}>
        <Text
          style={[Texts.productPrice, Texts.alignRight, styles.textQuantity]}
          numberOfLines={1}>
          {quantity === '1'
            ? strings('label.unit.one')
            : strings('label.unit.other', { qty: quantity })}
        </Text>
      </View>
      {/* CustomOptions button */}
      <View style={styles.containerProductCustomOptionsButton}>
        <TouchableOpacity
          style={styles.containerProductCustomOptionsArrow}
          onPress={onPressCustomOptions}>
          <SimpleLineIcons name={state.index === productItemId && state.isOpen ? 'arrow-down' : 'arrow-up'} color={blackFridayStore ? Color.black : Color.primary} size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

CartItem.defaultProps = {
  dinitos: '',
  promotion: '',
};

const height = 120;
const icon = 20;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderColor: Color.lightGrey,
    borderBottomWidth: 1,
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
  },
  containerContent: {
    height: height,
    marginTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerConfigurableOptions: {
    minHeight: height,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: Style.PADDING,
  },
  containerDinitos: {
    backgroundColor: Color.primary,
  },
  containerOffer: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING_LESS2,
    marginTop: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    marginLeft: Style.PADDING_LESS2,
    borderRadius: 3,
  },
  containerProduct: {
    flex: 1,
    flexDirection: 'row',
  },
  containerProductCustomOptions: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
  },
  containerProductCustomOptionsArrow: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerProductCustomOptionsButton: {
    flex: 0.15,
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    borderLeftWidth: 1,
    borderColor: Color.lightGrey,
    paddingLeft: Style.PADDING_LESS5,
    alignItems: 'center',
  },
  containerProductCustomOptionsValues: {
    flex: 0.85,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingRight: Style.PADDING_LESS5,
    height: '100%',
  },
  containerProductData: {
    flex: 0.7,
    flexDirection: 'column',
  },
  containerProductImage: {
    flex: 0.3,
    justifyContent: 'center',
  },
  containerProductInfo: {
    flex: 0.65,
  },
  containerProductName: {
    flex: 0.7,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingLeft: Style.PADDING_LESS2,
    paddingRight: Style.PADDING_LESS4,
  },
  containerProductNameAndPrice: {
    flexDirection: 'row',
  },
  containerProductPriceAndControl: {
    flex: 0.35,
    flexDirection: 'row',
  },
  containerProductPrice: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'flex-start',
    padding: Style.PADDING_LESS2,
  },
  containerProductPromo: {
    flexDirection: 'row',
    marginBottom: Style.PADDING_LESS2,
  },
  containerProductQuantityAndControl: {
    flex: 0.6,
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  containerProductQuantity: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerProductQuantityControlButton: {
    flex: 0.4,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
    // marginLeft: Style.PADDING_LESS4
  },
  containerProductQuantityControl: {
    flex: 0.6,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  containerProductQuantityValue: {
    flex: 0.4,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerPromotion: {
    backgroundColor: Color.redError,
  },
  containerProductTotalPrice: {
    flex: 0.3,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  image: {
    width: '100%',
    height: icon,
    tintColor: Color.primary,
  },
  imageProduct: {
    width: '100%',
    height: '100%',
  },
  textControl: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: '700',
  },
  textPrice: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.price,
    fontWeight: '800',
  },
  textQuantity: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primary,
    fontWeight: 'normal',
  },
});

export default CartItem;
