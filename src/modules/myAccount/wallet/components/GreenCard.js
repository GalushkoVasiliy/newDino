import React from 'react'
import {
  Image,
  Platform,
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  ImageBackground
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// Components


// Resources
import { Style, Texts } from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';
import { localAssets } from '../../../../resources/assets/assets'
import { Loading } from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';

const GreenCard = ({cardShowBalance, balanceAmount, cardLength, cardName, cardNumber, encodeCardNumber, id, style = {}, onPressCard, onPressDelete, isLoadingPostDelete, status }) => {

  const displayCardNumber = () => {
    const numberArr = []
    for (let index = 0; index < cardLength; index++) {
      // if (numberArr.length !== 0 && numberArr.length % 4 === 0) {
      //   numberArr.push('   ' + (cardNumber[index] ? cardNumber[index] : 'X'));
      // }
      if (cardNumber[index]) {
        numberArr.push(cardNumber[index]);
      }
      else { numberArr.push('X'); }
    }
    return numberArr
  }


  return (
    <>

      <View style={styles.greenCardContainer}>
        <TouchableOpacity onPress={onPressCard ? () => { onPressCard() } : null}>
          {/*<LinearGradient
            colors={[Color.primary, Color.third]}
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1, y: 0.0 }}
            style={{ ...styles.card, ...style }}
            key={id}
          >*/}
          <ImageBackground source={localAssets.imgWalletCard} resizeMode='stretch' style={{ ...styles.card, ...style }}>
            <View style={styles.headerContainer}>
              {/*<Image source={localAssets.imgLogoCard} style={styles.logo} resizeMode='cover' />*/}
            </View>

            <View style={styles.container}>
              <Text style={[Texts.subTitle, Texts.textColorWhite, Texts.alignLeft, styles.textTitle]}>{cardName}</Text>
              <View style={styles.border}>
                <Text style={[Texts.textNormal, Texts.textColorWhite, Texts.alignLeft, styles.textNumber]}>{encodeCardNumber ? encodeCardNumber : displayCardNumber()}</Text>
              </View>
              {cardShowBalance ?
                <View >
                  <Text style={[Texts.title, Texts.textColorWhite, Texts.alignLeft, styles.balanceAmount]}>{`${strings('wallet.balance')} ${balanceAmount}`}</Text>
                </View>
                :
                <View />
              }
            </View>
          {/*</LinearGradient>*/}
          </ImageBackground>
        </TouchableOpacity>
        <View style={{ flex: 1, flexDirection: 'row', justifyContent: 'space-between' }}>
          {status ?
            <Text style={[Texts.textNormal, Texts.textColorGray, Texts.alignLeft, styles.status]}>{`${strings('wallet.status')} ${status}`} </Text>
            :
            <Text style={[{ opacity: 0 }, Texts.textNormal, Texts.textColorGray, Texts.alignLeft, styles.status]}>{`${strings('wallet.status')} ${status}`} </Text>
          }
          {onPressCard ?
            <TouchableOpacity onPress={onPressCard}>
              <Text style={[Texts.textNormal, Texts.textColorGray, Texts.alignRight, styles.seeQR]}>{strings('wallet.seeQR')} </Text>
            </TouchableOpacity>
            :
            null
          }
        </View>
      </View>
      <DeleteButton
        onPressDelete={onPressDelete}
        isLoadingPostDelete={isLoadingPostDelete}
      />
    </>

  )
};

const DeleteButton = ({ onPressDelete, isLoadingPostDelete }) => {

  if (isLoadingPostDelete) {
    return (
      <View style={{ height: 20, width: 20 }}>
        <Loading transparent={true} visible={true} size={'small'} color={Color.white} />
      </View>
    )
  }

  if (onPressDelete) {
    return (
      <TouchableOpacity style={styles.deleteButton} onPress={() => { onPressDelete() }}>
        <Image source={localAssets.icRemove} style={styles.imageDelete} resizeMode='contain' />
      </TouchableOpacity>
    )
  }

  return (<View />)
}

const heightBanner = Platform.OS === 'ios' ? Style.DEVICE_HEIGHT / 3.7 : Style.DEVICE_HEIGHT / 3.9;

const styles = StyleSheet.create({
  balanceAmount: {
    // padding: Style.PADDING
  },
  border: {
    borderColor: 'white',
    borderWidth: 1,
    paddingVertical: Style.PADDING_LESS5,
    paddingHorizontal: Style.PADDING2,
    borderRadius: 10,
    justifyContent: 'center'
  },
  card: {
    width: Style.DEVICE_WIDTH * 0.9,
    height: heightBanner * 0.9,
    marginTop: heightBanner * 0.1,
    alignSelf: 'center',
    paddingHorizontal: Style.PADDING,
    display: 'flex',
  },
  container: {
    display: 'flex',
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  deleteButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: Color.greenTextShopPrimary,
    borderRadius: 50,
    padding: Style.PADDING_LESS6,
    marginTop: Style.PADDING_LESS6,
    marginRight: Style.PADDING_LESS6,
    //zIndex: 2,
    //elevation: 2,
  },
  greenCardContainer: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'center'
  },
  headerContainer: {
    marginVertical: heightBanner * 0.05
  },
  logo: {
    width: 60,
    height: 39,
  },
  imageDelete: {
    width: 18,
    height: 21,
  },
  seeQR: {
    paddingRight: Style.PADDING,
    paddingTop: Style.PADDING_LESS5,
    textDecorationLine: 'underline'
  },
  status: {
    paddingLeft: Style.PADDING,
    paddingTop: Style.PADDING_LESS5,
  },
  textNumber: {
    lineHeight: 20,
    marginBottom: 0
  },
  textTitle: {
  }
})
export { GreenCard }
