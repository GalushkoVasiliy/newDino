import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
// Components
import {AsyncImage, Link, Loading} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';


const GiftCard = (props) => {
  const { cardNumber, balance, image, qrAccessToken, loading, onPress } = props;

  return(
    <View style={styles.containerItem}>
      {/* Card Info */}
      <View style={styles.containerContent}>
        <View style={styles.containerData}>
          <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold] }>
            {strings('label.card', {cardNumber})}
          </Text>
        </View>
        {
          loading
            ? <View style={styles.containerButton}>
                <Loading transparent={true} visible={true}/>
              </View>
            : <Link
                containerStyle={styles.containerButton}
                textStyle={styles.textRemove}
                onPress={onPress}
              >
                {strings('button.remove')}
              </Link>
        }
      </View>

      {/* Card QR */}
      <View style={styles.containerImage}>
        <AsyncImage
          style={styles.image}
          source={{
            uri: image,
            headers: {
              Cookie: `hiperdino-auth=${qrAccessToken}`,
              hdauth: `${qrAccessToken}`
            }
          }}
          resizeMode={'contain'}
        />
      </View>

      {/* Card balance */}
      <View style={styles.containerBalance}>
        <View style={styles.containerBalanceAvailable}>
          <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold, Texts.alignCenter, styles.text] }>
            {balance}
          </Text>
        </View>
        <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold] }>
          {strings('giftCard.totalBalance')}
        </Text>
      </View>
    </View>
  )
};

const balanceSize = 70;
const imageSize   = Style.DEVICE_WIDTH / 1.5;
const styles = StyleSheet.create({
  containerBalance: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerBalanceAvailable: {
    height: balanceSize,
    width: balanceSize,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: balanceSize / 2,
    borderWidth: 1,
    borderColor: Color.grayLine,
    backgroundColor: Color.lightGrey,
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5
  },
  containerButton: {
    flex: 0.20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerContent: {
    flex: 1,
    width: '100%',
    flexDirection: 'row',
  },
  containerData: {
    flex: 0.80,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  containerImage: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Style.PADDING_LESS5
  },
  containerItem: {
    flex: 1
  },
  image: {
    flex: 1,
    height: imageSize,
    width: imageSize
  },
  text: {
    marginBottom: 0
  },
  textRemove: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.red,
    fontWeight: 'normal',
    textDecorationLine: 'none'
  }
});

export {GiftCard};
