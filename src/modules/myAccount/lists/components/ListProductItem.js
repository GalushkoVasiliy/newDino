import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Components
import {AsyncImage, CheckBoxItem} from '../../../../components';

// Managers
import {MeasureUnit} from '../../../product/managers/AttributeTypes';

// Resources
import {localAssets} from '@assets/assets';
import {strings} from '../../../../resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';
import ProductAttributesContainer from '../../../product/containers/ProductAttributesContainer';
import {Button} from 'react-native-elements';


const ListProductItem = (props) => {
  const {
    state,
    itemId,
    image,
    title,
    price,
    quantity,
    quantityLabel,
    rowTotal,
    measureUnit,
    showUnit,
    specialPrice,
    customOptions,
    hideButtonRemove,
    onPressCheckBox
  } = props;

  return (
    <View style={styles.container}>
      <View style={styles.containerContent}>
        {/* CheckBox */}
        {
          state
            ? <View style={styles.containerProductCheckBox}>
                <CheckBoxItem
                  text={''}
                  checkedIcon={'square'}
                  uncheckedIcon={'square-o'}
                  value={state && state.selectedItems.includes(itemId)}
                  onPress={() => onPressCheckBox()}
                />
              </View>
            : <View/>
        }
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
                <Text style={[Texts.productTitle, styles.textPrice]} numberOfLines={1}>
                  {rowTotal}
                </Text>
              </View>
            </View>

            {/* Dinitos Promotion */}
            {renderDinitos(props)}
          </View>

          {/* Product price and Product control */}
          {/* Product price and Product control */}
          <View style={styles.containerProductPriceAndControl}>
            <View style={styles.containerProductPrice}>
              <Text style={[Texts.productTitle, styles.textPrice, {color: Color.primary}]} numberOfLines={1}>
                {price}{showUnit}
              </Text>
            </View>

            {/* Quantity and Product decrease/increase */}
            <View style={styles.containerProductQuantityAndControl}>
              {
                (customOptions && customOptions.length > 0) || measureUnit === MeasureUnit.KG
                  ? renderCustomOptions(props)
                  : renderQuantity(props)
              }
            </View>
          </View>
        </View>
      </View>
      {/* Configurable options */}
      {/* //TODO CHANGE QTY ITEM LIST */}
      {/*renderConfigurableOptions(props)*/}
    </View>
  );
};

const renderConfigurableOptions = (props) => {
  const { loading, productId, state, onPressModify } = props;

  if (!state || !state.assets['arrow-up'] || !state.assets['arrow-down']) {
    return null;
  }

  if (state.index === productId && state.isOpen) {
    return (
      <View style={styles.containerConfigurableOptions}>
        <ProductAttributesContainer isCart={false} />
        <Button
          title={ strings('button.modify') }
          containerViewStyle={[Buttons.containerButtonAllWidth, Forms.width12, {marginTop: Style.PADDING} ]}
          buttonStyle={Buttons.buttonWhitePrimaryBorder}
          textStyle={ [Buttons.buttonText, Texts.textColorPrimary] }
          color={Color.primary}
          loading={loading}
          onPress={onPressModify}
        />
      </View>
    );
  }
  return <View/>;
};

const renderCustomOptions = (props) => {
  const { state, customOptionsLabel, onPressCustomOptions, productId, quantityLabel } = props;

  if (!state || !state.assets['arrow-up'] || !state.assets['arrow-down']) {
    return null;
  }

  const image = state.index === productId && state.isOpen ? state.assets['arrow-down'] : state.assets['arrow-up'];

  return (
    <View style={styles.containerProductCustomOptions}>
      {/* CustomOptions values */}
      <View style={styles.containerProductCustomOptionsValues}>
        <Text style={ [Texts.productPrice, Texts.alignRight, styles.textQuantity] } numberOfLines={1}>
          {customOptionsLabel}
        </Text>
        <Text style={ [Texts.productPrice, Texts.alignRight, styles.textQuantity] } numberOfLines={1}>
          {quantityLabel}
        </Text>
      </View>
      {renderRemoveButton(props)}
      {/* CustomOptions button TODO CHANGE QTY ITEM */}
{/*      <View style={styles.containerProductCustomOptionsButton}>
        <TouchableOpacity
          style={styles.containerProductCustomOptionsArrow}
          onPress={onPressCustomOptions}
        >
          <Image
            style={styles.image}
            source={image}
            resizeMode={'center'}
          />
        </TouchableOpacity>
      </View>*/}
    </View>
  );
};

const renderDinitos = (props) => {
  const { dinitos, hasDinitos } = props;

  if (!hasDinitos || !dinitos || dinitos.length === 0) {
    return null;
  }

  return (
    <View style={styles.containerProductPromo}>
      <View style={[styles.containerOffer, styles.containerDinitos]}>
        <Text style={[Texts.navBarDrawer, Texts.textColorWhite, {fontSize: Style.FONT_SIZE_SMALLER_1}]} numberOfLines={1}>
          {dinitos} {strings('title.dinitos')}
        </Text>
      </View>
    </View>
  );
};

const renderQuantity = (props) => {
  const { state, minOrderQty, onPressDecrease, onPressIncrease, onPressRemove, quantity, hideButtonRemove } = props;

  return (
    <View style={styles.containerProductQuantity}>
      {/* Value */}
      <View style={ hideButtonRemove ? styles.containerProductQuantityValueAllContainer : styles.containerProductQuantityValue}>
        <Text style={ [Texts.productPrice, styles.textQuantity]}>
          {strings('cart.unit', { qty: quantity })}
        </Text>
      </View>
      {/* Decrease or Remove button */}
      {renderRemoveButton(props)}

    </View>
  );
};
/*
const renderQuantity = (props) => {
  const { hideButtonRemove, quantity, showUnitProduct } = props;

  return (
    <View style={styles.containerProductQuantity}>
     {/*  Value
      <View style={ [styles.containerProductQuantityValue, {flex: hideButtonRemove ? 1 : 0.7}] }>
        <Text style={ [Texts.productPrice, styles.textQuantity]}>
          { showUnitProduct ? quantity : strings('cart.unit', { qty: quantity }) }
        </Text>
      </View>
       Remove button }
      {renderRemoveButton(props)}
    </View>
  );
};
*/

const renderRemoveButton = (props) => {
  const { state, hideButtonRemove, onPressRemove, quantity, minOrderQty, onPressDecrease, onPressIncrease } = props;
  const icon = state && state.assets && state.assets.trash ? state.assets.trash : {uri: ' '};

  // Hide button
  if (hideButtonRemove) {
    return null;
  }

  return (
    <View style={styles.containerProductQuantityControl}>

      {/*minOrderQty === quantity? */}
         <TouchableOpacity
            style={styles.containerProductQuantityControlButton}
            onPress={onPressRemove}
          >
            <Image
              style={styles.image}
              source={state.assets.trash}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
      {/*: <TouchableOpacity
            style={styles.containerProductQuantityControlButton}
            onPress={onPressDecrease}
          >
            <Text style={styles.textControl}>{'-'}</Text>
          </TouchableOpacity>
      */}

      {/* Increase */}
      {/*<TouchableOpacity
        style={styles.containerProductQuantityControlButton}
        onPress={onPressIncrease}
      >
        <Text style={styles.textControl}>{'+'}</Text>
      </TouchableOpacity>*/}
    </View>
  );
};

ListProductItem.defaultProps = {
  hideButtonRemove: false
};

const height = 100;
const icon   = 20;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderColor: Color.lightGrey,
    borderBottomWidth: 1,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
  },
  containerContent: {
    height: height,
    flexDirection: 'row',
    marginTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },

  containerDinitos:{
    backgroundColor: Color.primary,
  },
  containerOffer: {
    justifyContent:'center',
    alignItems:'center',
    padding: Style.PADDING_LESS2,
    marginTop: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    marginLeft: Style.PADDING_LESS2,
    borderRadius: 3,
  },
  containerProductCheckBox: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    // paddingRight: Style.PADDING_LESS1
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
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  containerProductCustomOptionsButton: {
    flex: 0.15,
    width: '100%',
    height: '100%',
    flexDirection: 'row',
    borderLeftWidth: 1,
    borderColor: Color.lightGrey,
    paddingLeft: Style.PADDING_LESS5
  },
  containerProductCustomOptionsValues: {
    flex: 0.85,
    justifyContent: 'flex-end',
    alignItems: 'flex-end',
    paddingRight: Style.PADDING_LESS5
  },
  containerProductData: {
    flex: 1,
    flexDirection: 'column',
  },
  containerProductImage: {
    flex: 0.25,
    justifyContent: 'center',
  },
  containerProductInfo: {
    flex: 0.65,
  },
  containerProductName: {
    flex: 0.7,
    justifyContent: 'flex-start',
    alignItems:'flex-start',
    paddingLeft: Style.PADDING_LESS2,
    paddingRight: Style.PADDING_LESS4,
  },
  containerProductNameAndPrice: {
    flexDirection: 'row'
  },
  containerProductPrice: {
    flex: 0.4,
    flexDirection: 'row',
    alignItems: 'center',
    padding: Style.PADDING_LESS4,
  },
  containerProductPriceAndControl: {
    flex: 0.35,
    flexDirection: 'row'
  },
  containerProductPromo: {
    flexDirection: 'row',
    marginBottom: Style.PADDING_LESS2
  },
  containerProductQuantity: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerProductQuantityAndControl: {
    flex: 0.7,
    alignItems:'center',
    justifyContent:'flex-end',
  },
  containerProductQuantityControl: {
    flex: 0.3,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  containerProductQuantityControlButton: {
    flex: 1,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
    // marginLeft: Style.PADDING_LESS4
  },
  containerProductQuantityValue: {
    // flex: 0.4,
    flex: 0.7,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  containerProductQuantityValueAllContainer: {
    // flex: 0.4,
    flex: 1,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  containerProductTotalPrice: {
    flex: 0.3,
    justifyContent: 'flex-start',
    alignItems:'flex-end',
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
    fontWeight: '800'
  },
  textQuantity: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primary,
    fontWeight: 'normal',
    textAlign: 'right',
    paddingRight: Style.PADDING_LESS5
  },
});


export default ListProductItem;
