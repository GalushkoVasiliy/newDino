import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
// Resources
import { localAssets } from '@assets/assets';
import { strings } from '../../../resources/locales/i18n';
import { Buttons, Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { filterOptions } from '../../filters/Atribute';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

const ElementButtonFilter = props => {
  const {
    onPress,
    ButtonCategoriesEnable,
    ButtonFilterEnable,
    ButtonBrandEnable,
    image,
    search,
    searchRecommended,
    title,
    searchLength,
    showDeleteFilter,
    onPressDeleteFilter,
    categoriesIsActive,
    FilterIsActive,
    BrandIsActive,
    isSopladeraPostalCode,
    blackFridayStore,
  } = props;

  let viewSearchRecommended = '';

  if (searchRecommended) {
    viewSearchRecommended = (
      <View style={styles.containerDeleteFilter}>
        <Text style={[styles.buttonText, Texts.textColorGray]}>
          {strings('search.searchRecommended', {
            index: searchLength,
            searchRecommended,
          })}
          <Text style={[styles.buttonText, Texts.textColorPrimary]}>
            {search}{' '}
          </Text>
        </Text>
      </View>
    );
  } else {
    viewSearchRecommended = (
      <View style={styles.containerDeleteFilter}>
        <Text style={[styles.buttonText, Texts.textColorGray]}>
          {strings('search.infoResult', { index: searchLength, search })}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {search.trim().length > 0 ? viewSearchRecommended : <View />}
      {/* Categories */}
      <View style={styles.containerRow}>
        {ButtonFilter(
          strings('button.categories'),
          image,
          styles.containerButtonLeft,
          ButtonCategoriesEnable,
          categoriesIsActive,
          () => onPress(filterOptions.categories),
          isSopladeraPostalCode,
          blackFridayStore,
        )}

        {/* Filter by */}
        {ButtonFilter(
          strings('button.filter'),
          image,
          styles.containerButtonMedium,
          ButtonFilterEnable,
          FilterIsActive,
          () => onPress(filterOptions.filter),
          isSopladeraPostalCode,
          blackFridayStore,
        )}

        {/* Brands */}
        {ButtonFilter(
          strings('button.brand'),
          image,
          styles.containerButtonRight,
          ButtonBrandEnable,
          BrandIsActive,
          () => onPress(filterOptions.brand),
          isSopladeraPostalCode,
          blackFridayStore,
        )}
      </View>
      {showDeleteFilter ? (
        <TouchableOpacity
          style={styles.containerDeleteFilter}
          onPress={onPressDeleteFilter}>
          <Image source={localAssets.icClose} style={styles.imageClose} />
          <Text style={[styles.buttonText, Texts.textColorGray]}>
            {strings('button.removeFilter')}
          </Text>
        </TouchableOpacity>
      ) : (
        <View />
      )}
      {/*title ?
        <View style={ [ styles.containerDeleteFilter ]}>
          <Text style={[ Texts.titleBig, {color: blackFridayStore ? Color.black : Color.second}, {fontWeight: '500', marginBottom: 0}]}>
            {title}
          </Text>
        </View>
        :
        <View/>
      */}
    </View>
  );
};

const ButtonFilter = (
  title,
  image,
  styleContainer,
  isActive,
  isUse,
  onPress,
  isSopladeraPostalCode,
  blackFridayStore,
) => {
  let styleButton = isUse
    ? Buttons.buttonPrimary
    : Buttons.buttonWhitePrimaryBorder;
  let styleText = isUse ? Texts.textColorWhite : Texts.textColorPrimary;
  let styleTintColor = isUse ? Color.white : Color.primary;

  if (isSopladeraPostalCode) {
    if (isUse) {
      styleButton = Buttons.buttonPrimarySopladera;
    } else {
      styleButton = Buttons.buttonWhitePrimarySopalderaBorder;
      styleText = Texts.textColorPrimarySopaldera;
      styleTintColor = Color.primaryOrange;
    }
  }

  if (blackFridayStore) {
    if (isUse) {
      styleButton = Buttons.buttonBlack;
    } else {
      styleButton = Buttons.buttonWhiteBlackBorder;
      styleText = Texts.textColorBlack;
      styleTintColor = Color.black;
    }
  }

  return (
    <View style={styleContainer}>
      {isActive ? (
        <View
          style={[
            Buttons.buttonGrayGrayBorderDisabled,
            styles.containerAlignCenter,
          ]}>
          <Text style={[styles.buttonText, Texts.textColorGrayDisabled]}>
            {title}
          </Text>
        </View>
      ) : (
        <TouchableOpacity
          style={[styleButton, styles.containerAlignTextAndImage]}
          onPress={() => onPress()}>
          <View style={styles.containerText}>
            <Text
              style={[styles.buttonText, Texts.textColorPrimary, styleText]}>
              {title}
            </Text>
          </View>

          <View style={styles.containerImage}>
            <SimpleLineIcons name={'arrow-down'} color={styleTintColor} size={14} />

            {/* <Image
              source={image}
              style={[styles.image, { tintColor: styleTintColor }]}
              resizeMode={'contain'}
            /> */}
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
};

const size = 54;
const iconSize = size / 5;
const styles = StyleSheet.create({
  buttonText: {
    fontSize: Style.FONT_SIZE_SMALL,
  },

  container: {
    padding: Style.PADDING_LESS8,
    paddingTop: 0,
    paddingBottom: Style.PADDING_LESS8,
    //borderBottomWidth: 1,
    //borderBottomColor: Color.lightGrey,
  },

  containerAlignCenter: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  containerAlignTextAndImage: {
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5,
  },

  containerButtonLeft: {
    flex: 1,
  },
  containerButtonMedium: {
    flex: 1,
    paddingLeft: Style.PADDING_LESS8,
    paddingRight: Style.PADDING_LESS8,
  },
  containerButtonRight: {
    flex: 1,
  },
  containerDeleteFilter: {
    marginTop: Style.PADDING_LESS6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  containerText: {
    flex: 0.8,
    alignItems: 'flex-start',
  },
  containerImage: {
    flex: 0.2,
    alignItems: 'flex-end',
  },
  containerRow: {
    flexDirection: 'row',
  },
  image: {
    width: iconSize,
    height: iconSize,
    marginLeft: Style.PADDING_LESS4,
  },
  imageClose: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.gray,
    marginRight: Style.PADDING_LESS3,
  },
});

export default ElementButtonFilter;
