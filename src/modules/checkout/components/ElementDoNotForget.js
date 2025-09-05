import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Button } from '@rneui/themed';
// Components
import { AsyncImage } from '../../../components/AsyncImage';

// Resources
import {localAssets} from '@assets/assets';
import {strings} from '../../../resources/locales/i18n';
import {Buttons, Style, Texts} from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import {Loading} from '../../../components';

import ProductAttributesContainer from '../../product/containers/ProductAttributesContainer';
import {Forms} from '../../../resources/styles';


const ElementDoNotForget = (props) => {
  const {
    image,
    title,
    newPrice,
    showUnit,
    loading,
    onPressDetails
  } = props;

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.containerContent}
        onPress={onPressDetails}
      >
        {loading && loading === true && <Loading transparent={true} visible={true}/>}

        {/* Product image and info */}
        <View style={styles.containerProduct}>
          {/* Product image */}
          <View style={styles.containerProductImage}>
            <AsyncImage
              source={{ uri: image }}
              resizeMode={'center'}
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
                  <Text style={[Texts.productTitle]} numberOfLines={4}>
                    {title}
                  </Text>
                </View>

              </View>

              {/* Dinitos Promotion */}
              {renderTags(props)}
            </View>

            {/* add Cart */}
            <View style={styles.containerProductPriceAndControl}>
              <View style={styles.containerProductPrice}>
                <Text style={[Texts.productPrice, Texts.textColorPrimary, styles.textProductNewPrice]} numberOfLines={1}>
                  {newPrice}{showUnit}
                </Text>
              </View>

              {/* Quantity and Product decrease/increase */}
              <View style={styles.containerProductQuantityAndControl}>
                <Button
                  loadingStyle={{
                    width: '100%',
                    textAlign: 'center',
                  }}
                  title={strings('button.add')}
                  containerViewStyle={[Buttons.containerButtonAllWidth, ]}
                  buttonStyle={[ Buttons.buttonWhitePrimaryBorder, { height: 45, width: '100%' }]}
                  titleStyle={ [Buttons.buttonText, Texts.textColorPrimary] }
                  color={Color.white}
                  onPress={ onPressDetails }
                />
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const renderTags = (props) => {
  const { tags } = props;

  if (tags.length === 0){
    return null
  }

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
      {
        tags.map((item) => {
          return(
            <View style={[styles.containerOffer, {backgroundColor: 'green'}]}>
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


ElementDoNotForget.defaultProps = {
  dinitos:   '',
};

const height = 85;
const icon   = 20;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    borderColor: Color.lightGrey,
    borderRadius: 5,
    borderWidth: 1,
    marginTop: Style.PADDING_LESS4,
    marginBottom: Style.PADDING_LESS4,
    padding: Style.PADDING_LESS5,
  },
  containerContent: {
    minHeight: height,
  },
  containerConfigurableOptions: {
    minHeight: height,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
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
  containerProduct: {
    flex: 1,
    flexDirection: 'row'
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
    flex: 0.7,
    flexDirection: 'row',
  },
  containerProductImage: {
    flex: 0.3,
    justifyContent: 'center',
  },
  containerProductInfo: {
    flex: 0.55,
  },
  containerProductName: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems:'flex-start',
    paddingLeft: Style.PADDING_LESS2,
    paddingRight: Style.PADDING_LESS2,
  },
  containerProductNameAndPrice: {
    flexDirection: 'row'
  },
  containerProductPriceAndControl: {
    flex: 0.45,
  },
  containerProductPrice: {
    flex: 0.6,
    justifyContent: 'flex-start',
    alignItems:'flex-end',
    padding: Style.PADDING_LESS2,
  },
  containerProductPromo: {
    flexDirection: 'row',
    marginBottom: Style.PADDING_LESS2
  },
  containerProductQuantityAndControl: {
    flex: 0.6,
    alignItems:'flex-end',
    justifyContent:'flex-end',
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
  containerPromotion:{
    backgroundColor: Color.redError,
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
    fontWeight: 'normal'
  }
});

export default ElementDoNotForget;
