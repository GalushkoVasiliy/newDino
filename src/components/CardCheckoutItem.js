import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View
} from 'react-native';
// Component
import {Link} from './index';

// Resources
import {strings} from '../resources/locales/i18n';
import {Style, Texts} from '../resources/styles';
import {localAssets} from '../resources/assets/assets';
import Color from '../resources/values/Color';

const CardCheckoutItem = (props) => {
  const { item, onPress } = props;
  const cardName   = (item.name) ? `${item.name}\n` : '';
  const cardNumber = (item.last4) ? `${item.last4}` : '';
  const cardInfo   = `${cardName}${cardNumber}`;
  const image      = (item.type === 'visa') ? localAssets.imgVisa : localAssets.imgMasterCard;

    return(
      <View style={styles.containerItem}>
        <View style={styles.containerCard}>
          <Image
            style={styles.imageCard}
            source={image}
            resizeMode={'contain'}
          />
        </View>
        <View style={styles.containerData}>
          <Text style={ [Texts.textNormal, Texts.textColorGray] }>
            *{cardInfo}
          </Text>
        </View>
        <Link
          containerStyle={ styles.containerRemove }
          textStyle={ styles.textRemove }
          onPress={ onPress }
        >
          {strings('button.remove')}
        </Link>
      </View>
    )
  };

const itemHeight = 100;
const iconSize   = 25;
const styles = StyleSheet.create({
  containerCard: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING_LESS5,
  },
  containerData: {
    flex: 0.60,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5,
  },
  containerItem: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
    height: itemHeight,
  },
  containerRemove: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageCard: {
    width: '100%',
    height: '100%'
  },
  imageRemove: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.grayLine
  },
  textRemove: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primary,
    fontWeight: 'normal'
  }
});

export {CardCheckoutItem};