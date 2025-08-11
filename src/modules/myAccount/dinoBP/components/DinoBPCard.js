import React from 'react';
import {Dimensions, ImageBackground, StyleSheet, Text, View} from 'react-native';
import {verticalScale} from 'react-native-size-matters';
// Actions
import {
  getDinoBPBalanceInfoBPAmountText,
  getDinoBPBalanceInfoBPExpirationText,
  getDinoBPBalanceInfoBPTotalAmount,
  getDinoBPBalanceInfoHDAmountText,
  getDinoBPBalanceInfoHDExpirationText,
  getDinoBPBalanceInfoHDTotalAmount
} from 'modules/myAccount/dinoBP/DinoBPActions';

// Components
import {AsyncImage} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import {localAssets} from 'resources/assets/assets';
import Color from 'resources/values/Color';


const DinoBPCard = (props) => {
  const { cardNumber, balanceInfoBP, balanceInfoHD, image, qrAccessToken, loading, onPress } = props;
  const amountTextBP     = strings("dinoBP.atBPServiceStations");
  const expirationTextBP = getDinoBPBalanceInfoBPExpirationText(balanceInfoBP);
  const totalAmountBP    = getDinoBPBalanceInfoBPTotalAmount(balanceInfoBP);
  const amountTextHD     = strings("dinoBP.inHiperdino");
  const expirationTextHD = getDinoBPBalanceInfoHDExpirationText(balanceInfoHD);
  const totalAmountHD    = getDinoBPBalanceInfoHDTotalAmount(balanceInfoHD);

  return(
    <View style={styles.containerItem}>
      {/* Card QR */}
      <View style={styles.containerCard}>
        <ImageBackground
          style={styles.containerCardImage}
          source={localAssets.imgCardBP}
          resizeMode={'cover'}
        >
          <View style={styles.containerImageQRLeft}/>

          {/* QR */}
          <View style={styles.containerImageQRRight}>
            <View style={styles.containerImageQRRightTop} />
            <View style={styles.containerImageQRRightBottom}>
              <AsyncImage
                placeholderColor={"transparent"}
                placeholderImage={localAssets.icDino}
                style={styles.imageQR}
                source={{
                  uri: image,
                  headers: {
                    Cookie: `hiperdino-auth=${qrAccessToken}`,
                    hdauth: `${qrAccessToken}`
                  }
                }}
              />
            </View>
          </View>
        </ImageBackground>
      </View>

      {/* Content */}
      <View style={styles.containerContent}>
        {/* Title available discount */}
        <View style={styles.containerContentTitle}>
          <Text style={[Texts.textNormal, Texts.textFontWeightBold]} >
            {strings("dinoBP.available")}
          </Text>
        </View>

        {/* Card discount */}
        <View style={styles.containerDiscount}>
          {/* Discount HD */}
          <View style={styles.containerDiscountColumn}>
            <View style={styles.containerDiscountPrice}>
              <Text style={ [Texts.titleBig, Texts.textColorWhite, Texts.textFontWeightBold, styles.textDiscount] }>
                {totalAmountHD}
              </Text>
            </View>
            <Text style={ [Texts.textNormal, styles.text] }>{amountTextHD}</Text>
          </View>

          <View style={styles.containerDiscountEmpty} />

          {/* Discount BP*/}
          <View style={styles.containerDiscountColumn}>
            <View style={styles.containerDiscountPrice}>
              <Text style={ [Texts.titleBig, Texts.textColorWhite, Texts.textFontWeightBold, styles.textDiscount] }>
                {totalAmountBP}
              </Text>
            </View>
            <Text style={ [Texts.textNormal, styles.text] }>{amountTextBP}</Text>
          </View>
        </View>

      </View>
      {/* Card Balance Info */}
      <View style={styles.containerBalanceInfo}>
        <Text style={ [Texts.textNormal, Texts.alignCenter, Texts.textFontWeightBold] }>
          {expirationTextHD}
        </Text>
        <Text style={ [Texts.textNormal, Texts.alignCenter, Texts.textFontWeightBold] }>
          {expirationTextBP}
        </Text>
      </View>
    </View>
  )
};

const { width } = Dimensions.get('window');
const cardWidth = width / 1.4;
const cardHeight = cardWidth / 1.586; // Aspect ratio from cards
const styles = StyleSheet.create({
  containerBalanceInfo: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING_LESS5,
  },
  containerButton: {
    flex: 0.20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerCard: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerCardImage: {
    width: cardWidth,
    height: cardHeight,
    flexDirection: 'row',
    borderRadius: 10,
  },
  containerContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Style.PADDING,
  },
  containerContentTitle: {
    width: '100%',
    justifyContent:'center',
    alignItems:'center',
    marginVertical: Style.PADDING_LESS8,
  },
  containerData: {
    flex: 0.80,
    justifyContent: 'center',
    alignItems: 'flex-start'
  },
  containerDiscount: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-around',
  },
  containerDiscountColumn: {
    alignItems: 'center',
    justifyContent: 'flex-start',
  },
  containerDiscountEmpty: {
    flex: 0.1
  },
  containerDiscountPrice: {
    height: verticalScale(65),
    width: verticalScale(75),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15,
    backgroundColor: Color.primary,
  },
  containerImageQRLeft: {
    flex: 0.6,
  },
  containerImageQRRight: {
    flex: 0.4,
  },
  containerImageQRRightBottom: {
    flex: 0.55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerImageQRRightTop: {
    flex: 0.45,
  },
  containerItem: {
    flex: 1,
  },
  containerItemBalance: {
    flexDirection: 'row'
  },
  imageQR: {
    height: '90%',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Style.PADDING_LESS5,
  },
  text: {
    marginTop: Style.PADDING_LESS5
  },
  textDiscount: {
    marginBottom: 0,
  },
  textRemove: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.red,
    fontWeight: 'normal',
    textDecorationLine: 'none'
  }
});

export {DinoBPCard};
