import React from 'react';
import {
  Image,
  StyleSheet,
  Text, TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from 'react-native-elements';

// Actions
import {
  getShowUnitOldPrice,
  getOldPriceIfExistsSpecialPrice
} from 'modules/product/ProductActions';

// Components
import {AsyncImage, Loading} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {localAssets} from '@assets/assets';
import {Buttons, ColorTags, Style, Texts} from '../../../resources/styles/index';
import Color from 'resources/values/Color';
import { ItemType, MeasureUnit } from '../../product/managers/AttributeTypes';

const ElementProductList = (props) => {
  const {
    assets,
    image,
    title,
    newPrice,
    oldPrice,
    showUnit,
    loading,
    hasOptions,
    promotion,
    itemIsInCart,
    onPressAddToCart,
    onPressAddToLists,
    onPressDetails,
    blackFridayStore
  } = props;

  const showOldPrice     = getOldPriceIfExistsSpecialPrice(oldPrice, newPrice);
  const showUnitOldPrice = getShowUnitOldPrice(oldPrice, newPrice, showUnit);

  let textColor = Color.primary

  if (blackFridayStore){
    textColor = Color.black
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPressDetails} style={styles.containerImage}>
        <AsyncImage
          resizeMode={'contain'}
          source={{ uri: image }}
          style={styles.image}
          placeholderImage= {localAssets.imgPlaceholder}
          placeholderColor= {'white'}
        />
      </TouchableOpacity>

      {/* Promotions */}
      <View style={styles.containerIcon}>
        {renderOffers(props, showOldPrice)}
        {renderPromotions(props, showOldPrice)}
      </View>

      {/* Lists button */}
      {renderListIcon(props)}

      <View style={styles.containerMain}>
        <Text style={Texts.productTitle} numberOfLines={4} >{title}</Text>
      </View>

      {/* Dinitos */}
      {/*renderDinitos(props)*/}
      {/* Tags */}
      {renderTags(props)}

      <View style={styles.containerPrice}>
        <View style={styles.containerShowPrice}>
          <Text numberOfLines={1} style={[Texts.productPrice, styles.textProductNewPrice, {color: textColor}]}>
            {newPrice}{showUnit}
          </Text>
        </View>
        {showOldPrice ?
          <View style={styles.containerShowOldPrice}>
            <Text numberOfLines={1} style={[Texts.productOldPrice, styles.textProductOldPrice]}>
              {showOldPrice}{showUnitOldPrice}
            </Text>
          </View>
          :
          <View/>
        }
      </View>

      {renderButton(props)}
    </View>
  );
};

const renderButton = (props) => {
  const {
    assets,
    hasOptions,
    loading,
    measureUnit,
    quantity,
    onPressAddToCart,
    minOrderQty,
    loadingCartItem,
    onPressIncrease,
    onPressQuantityUpdate,
    onPressDecrease,
    onPressRemove,
    blackFridayStore
  } = props;

  let styleButton = Buttons.buttonWhitePrimaryBorder;
  let textColor = Texts.textColorPrimary;
  let colorLoading = Color.primary;

  if (quantity){
    styleButton = Buttons.buttonPrimary;
    textColor = Texts.textColorWhite;
  }

  if (blackFridayStore) {
    colorLoading = Color.orangeBlackFriday;
    if (quantity){
      styleButton = Buttons.buttonPrimaryBlackFriday;
      textColor = Texts.textColorWhite;
    }else {
      styleButton = Buttons.buttonWhiteBlackBorder ;
      textColor = Texts.textColorBlack;
    }
  }


  if (loading || measureUnit === MeasureUnit.KG || hasOptions || quantity === '') {
    const titleButton = quantity ? strings('button.added') : strings('button.add');
    return (
      <View style={styles.containerButton}>
        <Button
          title={!loading ? titleButton : ''}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={styleButton}
          textStyle={
              [Buttons.buttonText, textColor, {fontWeight: '600'}]
          }
          color={blackFridayStore ? Color.black : colorLoading}
          loading={loading}
          onPress={!loading ? onPressAddToCart : null}
        />
      </View>
    )
  }

  return (
    <View style={styles.containerButton}>
      <View style={Buttons.containerButtonAllWidth}>
        <View style={blackFridayStore ? Buttons.buttonWhitePrimaryBlackFridayBorder : Buttons.buttonWhitePrimaryBorder}>
          <View style={{flex: 1, flexDirection: 'row', backgroundColor: colorLoading, alignItems:'center', paddingRight: Style.PADDING_LESS5, paddingLeft: Style.PADDING_LESS5}}>
            <View style={{flex: 0.4}}>
              <Text style={[{ fontSize: Style.FONT_SIZE }, {color : blackFridayStore ? Color.black : Color.white } ] }>
                {quantity === "1" ?
                  strings('label.unit.one')
                  :
                  strings('label.unit.other', {qty: quantity})}
                </Text>
            </View>
            <View style={styles.containerProductQuantityAndControl}>
              {loadingCartItem ?

                <Loading transparent={true} visible={true} color={Color.white}/>
                :
              <View style={styles.containerProductQuantityControl}>

                {
                  minOrderQty === quantity ?
                    <TouchableOpacity
                      style={styles.containerProductQuantityControlButton}
                      onPress={() => onPressRemove()}
                    >
                      <Image
                        style={[styles.imageButton,  {tintColor : blackFridayStore ? Color.black : Color.white}]}
                        source={assets.trash}
                        resizeMode={'contain'}
                      />
                    </TouchableOpacity>
                    :
                    <TouchableOpacity
                      style={styles.containerProductQuantityControlButton}
                      onPress={() => onPressDecrease()}
                    >
                      <Text style={
                        [

                        styles.textControl,
                          {
                            fontSize: Style.FONT_SIZE_TITLE_BIGGER2,
                            color : blackFridayStore ? Color.black : Color.white }]}>{'-'}</Text>
                    </TouchableOpacity>
                }

                <View style={styles.containerProductQuantityControlInput}>
                  <TextInput
                    defaultValue={quantity}
                    style={[Texts.textNormal, styles.inputText]}
                    keyboardType={'numeric'}
                    maxLength={2}
                    onChangeText={ (value) => onPressQuantityUpdate(value) }
                  />
                </View>

                 {/*Increase*/}
                <TouchableOpacity
                  style={styles.containerProductQuantityControlButton}
                  onPress={ () => onPressIncrease()}
                >
                  <Text style={[styles.textControl, {color : blackFridayStore ? Color.black : Color.white }]}>{'+'}</Text>
                </TouchableOpacity>

              </View>
              }
            </View>
          </View>
        </View>
      </View>
    </View>
  )
};

const renderDinitos = (props) => {
  const { dinitos, hasDinitos } = props;

  if (!hasDinitos || !dinitos || dinitos.length === 0) {
    return null;
  }

  return (
    <View style={styles.containerDinitos}>
      <View style={[styles.containerOffer, styles.containerDinitosBackground]}>
        <Text style={[Texts.navBarDrawer, Texts.textColorWhite]} numberOfLines={1}>
          {`${dinitos} ${strings('title.dinitos')}`}
        </Text>
      </View>
    </View>
  );
};

const renderListIcon = (props) => {
  const { assets, hasOptions, onPressAddToLists, blackFridayStore } = props;

  // Don't show icon in products with Configurable Options
  if (hasOptions) {
    return null;
  }

  return (
    <TouchableOpacity
      style={styles.containerLists}
      onPress={onPressAddToLists}
    >
      <Image
        source={assets['options-vertical']}
        style={[styles.icon, {tintColor: blackFridayStore ? Color.orangeBlackFriday : Color.second }]}
        resizeMode={'contain'}
      />
    </TouchableOpacity>
  )
};

const renderOffers = (props, showOldPrice) => {
  if (!showOldPrice) {
    return null;
  }

  return (
    <View style={[styles.containerOffer, styles.containerPromotion]}>
      <Text style={[Texts.navBarDrawer, Texts.textColorWhite]} numberOfLines={1}>
        {strings('product.offer')}
      </Text>
    </View>
  );
};

const renderPromotions = (props, showOldPrice) => {
  const { promotion } = props;

  if (!promotion || promotion.length === 0) {
    return null;
  }

  return (
    <View style={[styles.containerOffer, styles.containerPromotion, showOldPrice ? {width: '61%'} : {width: 'auto'} ]}>
      <Text style={[Texts.navBarDrawer, Texts.textColorWhite]} numberOfLines={1}>
        {promotion}
      </Text>
    </View>
  );
};

const renderTags = (props) => {
  const { tags } = props;

  if (tags.length === 0){
    return null
  }

  return (
    <View style={{maxHeight: 55, flexDirection: 'row', flexWrap: 'wrap' }}>
      {
        tags.map((item) => {
          return(
            <View style={[styles.containerOffer, {backgroundColor: 'green'}, ColorTags[item.replace(/\s/g, '').toLowerCase()] ]}>
              <Text style={[Texts.navBarDrawer, Texts.textColorWhite]} numberOfLines={1}>
                {item}
              </Text>
            </View>
          )
        })
      }
    </View>
  )
};

const iconSize = Style.ICON_SIZE;
const height   = 370;
const icon   = 20;
const styles = StyleSheet.create({
  container: {
    width: '50%',
    height: height,
    backgroundColor: 'white',
    padding: Style.PADDING_LESS8,
    borderWidth: 0.5,
    borderRadius: 5,
    borderColor: Color.lightGrey,
  },
  containerButton:{
    backgroundColor: 'white',
  },
  containerDinitos:{
    flexDirection: 'row',
    paddingTop: Style.PADDING_LESS5,
    paddingBottom: Style.PADDING_LESS5,
  },
  containerDinitosBackground: {
    backgroundColor: Color.primary,
  },
  containerIcon: {
    flexDirection: 'row',
    position: 'absolute',
    padding: Style.PADDING_LESS8,
  },
  containerImage: {
    width: '100%',
    height: '40%',
  },
  containerLists: {
    width: iconSize,
    height: iconSize,
    position: 'absolute',
    right: 0,
    marginTop: Style.PADDING_LESS8,
    marginBottom: Style.PADDING_LESS8,
    marginLeft: Style.PADDING_LESS4,
    marginRight: Style.PADDING_LESS4,
  },
  containerMain: {
    flex: 1,
    marginTop: Style.PADDING_LESS8
  },
  containerOffer: {
    justifyContent:'center',
    alignItems:'center',
    padding: 3,
    margin: Style.PADDING_LESS2,
    marginLeft: 0,
    marginRight: Style.PADDING_LESS4,
    borderRadius: 3,
  },
  containerPrice: {
    width: '100%',
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    backgroundColor:'white'
  },
  containerPromotion:{
    backgroundColor: Color.redError,
  },
  containerProductQuantityAndControl: {
    flex: 0.6,
    height: '100%',
    alignItems:'flex-end',
    justifyContent:'center',
  },
  containerProductQuantityControl: {
    flex: 0.7,
    height: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
  },
  containerProductQuantityControlButton: {
    flex: 0.4,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
  },
  containerProductQuantityControlInput: {
    flex: 0.4,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
    backgroundColor: Color.white,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2
  },
  containerShowOldPrice: {
    flex: 0.6,
    justifyContent:'center',
    alignItems: 'flex-end',
  },
  containerShowPrice:{
    flex: 1,
    justifyContent:'center',
    alignItems: 'flex-start',
  },
  icon: {
    width: '100%',
    height: '100%',
    tintColor: Color.second
  },
  image: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageButton: {
    width: '120%',
    height: 20,
    tintColor: Color.primary,
  },
  textControl: {
    fontSize: Style.FONT_SIZE_TITLE_BIGGER,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: '700',
  },
  textProductNewPrice: {
    fontSize: Style.FONT_SIZE_TITLE
  },
  textProductOldPrice: {
    fontSize: Style.FONT_SIZE_SMALLER,
    //paddingLeft: Style.PADDING_LESS5
  },
  inputText: {
    color: Color.primary,
    width:'100%',
    height: '100%',
    margin:0,
    padding:0,
    textAlign: 'center',
    justifyContent: 'center'
  }
});

export default ElementProductList;
