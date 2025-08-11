import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import {localAssets} from '@assets/assets';
import {Buttons, Style, Texts} from '../../../resources/styles';
import {strings} from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';


const ButtonFilterCategories = (props) => {
  const {
    ButtonCategoriesEnable,
    categoriesIsActive,
    image,
    showDeleteFilter,
    onPress,
    onPressDeleteFilter
  } = props;

  return(
    <View style={styles.container}>
      <View style={styles.containerRow}>
        <View style={styles.containerButtonLeft}>
          {
            ButtonCategoriesEnable
              ? <View style={[Buttons.buttonGrayGrayBorderDisabled, styles.containerAlignCenter]}>
                <Text style={[styles.buttonText,Texts.textColorGrayDisabled]}>
                  {strings('button.categories')}
                </Text>
              </View>
              : <TouchableOpacity
                style={[categoriesIsActive ? Buttons.buttonPrimary : Buttons.buttonWhitePrimaryBorder, styles.containerAlignTextAndImage]}
                onPress={() => onPress()}
              >
                <View style={styles.containerText}>
                  <Text style={[styles.buttonText, categoriesIsActive ? Texts.textColorWhite : Texts.textColorPrimary]}>
                    {strings('button.categories')}
                  </Text>
                </View>

                <View style={styles.containerImage}>
                  <View>
                    <Image
                      source={image}
                      style={[styles.image, {tintColor: categoriesIsActive ? Color.white : Color.primary}, ]}
                      resizeMode={'contain'}
                    />
                  </View>
                </View>
              </TouchableOpacity>
          }

          {
            showDeleteFilter
              ? <TouchableOpacity style={styles.containerDeleteFilter} onPress={onPressDeleteFilter}>
                <Image
                  source={localAssets.icClose}
                  style={styles.imageClose}
                />
                <Text style={[styles.buttonText, Texts.textColorGray]}>
                  {strings('button.removeFilter')}
                </Text>
              </TouchableOpacity>
              : <View/>
          }
        </View>
      </View>
    </View>
  )
};

const size        = 54;
const iconSize    = size / 5;
const styles = StyleSheet.create({
  buttonText: {
    fontSize: Style.FONT_SIZE_SMALL
  },

  container: {
    padding: Style.PADDING_LESS8,
    paddingTop: 0,
  },

  containerAlignCenter:{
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
    flex: 0.35,
  },

  containerDeleteFilter:{
    marginTop: Style.PADDING_LESS6,
    flexDirection: 'row',
    alignItems: 'center'
  },
  containerText:{
    flex: 0.8,
    alignItems: 'flex-start',
  },
  containerImage:{
    flex: 0.2,
    alignItems: 'flex-end',
  },
  containerRow:{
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
    marginRight: Style.PADDING_LESS3
  }
});

export default ButtonFilterCategories;