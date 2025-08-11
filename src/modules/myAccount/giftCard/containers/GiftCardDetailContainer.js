import React, {Component} from 'react';
import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiDelGiftCard,
  getItemBalance,
  getItemCardNumber,
  getItemCardNumberFourLastNumbers,
  getItemCardQR
} from '../GiftCardActions';
import {getImageCodeQR} from 'modules/myAccount/dinoBP/DinoBPActions';

// Components
import {GiftCard} from '../components/GiftCard';
import {Loading} from 'components';

// Resources
import {strings} from 'resources/locales/i18n';
import {localAssets} from 'resources/assets/assets';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class GiftCardDetailContainer extends Component {

  render() {
    return (
      <ScrollView style={styles.container}>
        {this.renderContent()}
        {this.renderButton()}
        {/*{this.renderLoading()}*/}
      </ScrollView>
    );
  }

  renderButton() {
    const { giftCardSelected } = this.props;
    const cardNumber = getItemCardNumber(giftCardSelected);

    return (
      <TouchableOpacity
        style={styles.containerButton}
        onPress={() => this._onPressShowMovements(cardNumber)}
      >
        <Text style={ [Texts.textNormal, Texts.textColorSecond, {flex: 1}] }>
          {strings('button.seeMovements')}
        </Text>
        <Image
          style={styles.image}
          source={localAssets.icArrowRight}
          resizeMode={'contain'}
        />
      </TouchableOpacity>
    )
  }

  renderContent() {
    const { giftCardSelected, imagesBaseHost, imagesPaths, isLoading, qrAccessToken, qrPaths } = this.props;
    const { qr }         = imagesPaths;
    const { gift_cards } = qrPaths;
    const cardNumber     = getItemCardNumber(giftCardSelected);
    const cardNumberLast = getItemCardNumberFourLastNumbers(giftCardSelected);
    const cardBalance    = getItemBalance(giftCardSelected);
    const imageQrUrl     = getItemCardQR(giftCardSelected);
    const imageQR        = getImageCodeQR(imagesBaseHost, qr, gift_cards, imageQrUrl);

    return (
      <View style={styles.containerContent}>
        <GiftCard
          cardNumber={cardNumberLast}
          balance={cardBalance}
          image={imageQR}
          qrAccessToken={qrAccessToken}
          loading={isLoading}
          onPress={() => this._onPressCardDelete(cardNumber)}
        />
      </View>
    )
  }

  renderLoading() {
    const { isLoading } = this.props;

    if (!isLoading) {
      return <View />
    }

    return <Loading transparent={true} visible={true} />;
  }

  /** PRIVATE METHODS **/
  _apiGiftCardDelete = (cardNumber) => {
    this.props.apiDelGiftCard(this.props, cardNumber);
  };

  _onPressCardDelete = (cardNumber) => {
    this._apiGiftCardDelete(cardNumber);
  };

  _onPressShowMovements = (cardNumber) => {
    Routing.route(Routing.myAccountGiftCardMovements, {cardNumber});
  };
}

const iconArrowSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerButton: {
    flex: 0.2,
    flexDirection: 'row',
    height: 70,
    width: '100%',
    alignItems: 'center',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderTopColor: Color.lightGrey,
    borderBottomColor: Color.lightGrey,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    marginTop: Style.PADDING_LESS5
  },
  containerContent: {
    flex: 0.8,
    padding: Style.PADDING
  },
  containerLoading: {
    alignItems: 'center',
    justifyContent: 'center'
  },
  image: {
    height: iconArrowSize,
    width: iconArrowSize,
    tintColor: Color.gray
  }
});

const mapStateToProps = ({ AppReducer, GiftCardReducer, UserReducer }) => {
  const { imagesPaths, imagesBaseHost, qrAccessToken, qrPaths } = AppReducer;
  const { giftCardSelected, isLoading } = GiftCardReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    imagesPaths, imagesBaseHost, qrAccessToken, qrPaths,
    giftCardSelected, isLoading,
    accessToken, storeCode
  }
};

const mapStateToPropsAction = {
  apiDelGiftCard
};

export default connect(mapStateToProps, mapStateToPropsAction)(GiftCardDetailContainer);
