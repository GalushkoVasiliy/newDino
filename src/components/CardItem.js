import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
// Resources
import {Style, Texts} from '../resources/styles';
import {localAssets} from '../resources/assets/assets';
import Color from '../resources/values/Color';

const CardItem = (props) => {
  const { item, onPress } = props;
  const cardInfo = item.last4 ? item.name + '\n' + item.last4 : item.name;
  const image    = (item.type === 'visa') ? localAssets.imgVisa : localAssets.imgMasterCard;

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
          <Text style={ [Texts.textNormal, styles.text] }>
            {cardInfo}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.containerRemove}
          onPress={onPress}
        >
          <Image
            style={styles.imageRemove}
            source={localAssets.icClose}
            resizeMode={'contain'}
          />
        </TouchableOpacity>
      </View>
    )
  };

const itemHeight = 100;
const cardSize   = 80;
const iconSize   = 25;
const lineWidth  = 0.5;
const styles = StyleSheet.create({
  containerCard: {
    flex: 0.25,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerData: {
    flex: 0.60,
    justifyContent: 'center',
    alignItems: 'flex-start',
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5
  },
  containerItem: {
    flex: 1,
    flexDirection: 'row',
    height: itemHeight,
    borderBottomWidth: lineWidth,
    borderBottomColor: Color.grayLine,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING
  },
  containerRemove: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center'
  },
  imageCard: {
    width: cardSize,
    height: '100%'
  },
  imageRemove: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.grayLine
  },
  text: {
    fontWeight: 'bold'
  }
});

export {CardItem};