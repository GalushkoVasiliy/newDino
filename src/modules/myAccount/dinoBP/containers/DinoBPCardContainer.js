import React, {Component} from 'react';
import {Image, ScrollView, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';

// Actions
import {
  apiPostDinoBPCardRemove,
  getDinoBPBalanceInfoBP,
  getDinoBPBalanceInfoHD,
  getDinoBPCardId,
  getDinoBPFirstCard,
  getDinoBPCardQR,
  getDinoBPLastFourCardNumber,
  getImageCodeQR
} from '../DinoBPActions';

// Components
import {Loading} from 'components';
import {DinoBPCard} from '../components/DinoBPCard';

// Resources
import {strings} from 'resources/locales/i18n';
import {localAssets} from 'resources/assets/assets';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import DinoBpHeader from '../components/DinoBPHeader';
import ShopHomeItem from '../../../shopHome/components/ShopHomeItem';
import ShopHomeTop from '../../../shopHome/components/ShopHomeTop';


class DinoBPCardContainer extends Component {
  //TODO QUITAR EL SCROLLVIEW Y PONER UN VIEW
  render() {
    return (
      <View style={styles.container}>
        {this.renderDinoBPHeader()}
        {this.renderContent()}
        {this.renderButton()}
        {/*{this.renderLoading()}*/}
      </View>
    );
  }

  renderDinoBPHeader() {
    const { dataCards } = this.props;
    const data          = getDinoBPFirstCard(dataCards);
    const cardNumber    = getDinoBPLastFourCardNumber(data);
    const cardId        = getDinoBPCardId(data);

    return(
      <View style={{ flex:0.135}}>
        <ShopHomeTop
          shopName={strings('label.card', {cardNumber: cardNumber})}
          onPress={() => this._onPressCardDelete(cardId)}
          titleButton={strings('button.remove')}
          showSecondText={true}
        />
      </View>
    )
  }

  renderButton() {
    const { dataCards } = this.props;
    const data   = getDinoBPFirstCard(dataCards);
    const cardId = getDinoBPCardId(data);

    return (
      <View style={styles.containerButton}>
        <ShopHomeItem
          image={localAssets.icCards}
          title={strings("dinoBP.movementsTitle")}
          message={strings("dinoBP.movementsMessage")}
          enabled={true}
          onPress={() => this._onPressShowMovements(cardId)}
          showBorder={true}
          showBorderTop={true}
        />
      </View>
    )
  }

  renderContent() {
    const { dataCards, imagesBaseHost, imagesPaths, isLoadingDinoBP, qrAccessToken, qrPaths } = this.props;
    const { qr }        = imagesPaths;
    const { bp_cards }  = qrPaths;
    const data          = getDinoBPFirstCard(dataCards);
    const cardId        = getDinoBPCardId(data);
    const cardNumber    = getDinoBPLastFourCardNumber(data);
    const balanceInfoBP = getDinoBPBalanceInfoBP(data);
    const balanceInfoHD = getDinoBPBalanceInfoHD(data);
    const imageQrUrl    = getDinoBPCardQR(data);
    const imageQR       = getImageCodeQR(imagesBaseHost, qr, bp_cards, imageQrUrl);

    return (
      <View style={styles.containerContent}>
        <DinoBPCard
          cardNumber={cardNumber}
          balanceInfoBP={balanceInfoBP}
          balanceInfoHD={balanceInfoHD}
          image={imageQR}
          qrAccessToken={qrAccessToken}
          loading={isLoadingDinoBP}
          onPress={ () => this._onPressCardDelete(cardId)}
        />
      </View>
    )
  }

  renderLoading() {
    const { isLoadingDinoBP } = this.props;

    if (!isLoadingDinoBP) {
      return <View />
    }

    return <Loading transparent={true} visible={true} />;
  }

  /** PRIVATE METHODS **/
  _apiPostDinoBPCardRemove = (cardId) => {
    this.props.apiPostDinoBPCardRemove(this.props, cardId);
  };

  _onPressCardDelete = (cardId) => {
    this._apiPostDinoBPCardRemove(cardId);
  };

  _onPressShowMovements = (cardId) => {
    Routing.route(Routing.myAccountDinoBPMovements, {cardId});
  };
}

const iconArrowSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.greenBackground
  },
  containerButton: {
    flex: 0.2,
    maxHeight: 90,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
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

const mapStateToProps = ({ AppReducer, DinoBPReducer, UserReducer }) => {
  const { imagesPaths, imagesBaseHost, qrAccessToken, qrPaths } = AppReducer;
  const { dataCards, isLoadingDinoBP } = DinoBPReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    imagesPaths, imagesBaseHost, qrAccessToken, qrPaths,
    dataCards, isLoadingDinoBP,
    accessToken, storeCode
  }
};

const mapStateToPropsAction = {
  apiPostDinoBPCardRemove
};

export default connect(mapStateToProps, mapStateToPropsAction)(DinoBPCardContainer);
