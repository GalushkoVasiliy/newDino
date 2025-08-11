import React, { Component } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { connect } from 'react-redux';

// Actions

// Components
import { AsyncImage, Loading } from 'components';
import { GreenCard } from '../components/GreenCard';

// Containers

// Resources
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { localAssets } from '../../../../resources/assets/assets';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import { getCodeQr } from '../../../fastPass/FastPassManager';



class WalletQrCardContainer extends Component {

  render() {
    const { cardLength, cardDescription, encodeCardNumber } = this.props;

    return (
      <ScrollView style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('title.cardDetail')}</Text>
        <GreenCard
          cardLength={cardLength}
          cardName={cardDescription}
          encodeCardNumber={encodeCardNumber}
        />
        {this.renderQr()}
      </ScrollView>
    );
  }

  renderQr() {
    const { qrFilename } = this.props;
    const { qrAccessToken, imagesBaseHost, imagesPaths, qrPaths } = this.props
    const { qr } = imagesPaths;
    const { wallet } = qrPaths;

    const imageQr = getCodeQr(imagesBaseHost, qr, wallet, qrFilename);

    return (
      <View style={styles.containerQR}>
        <View style={{flex: 0.6}}>
          <AsyncImage
            style={styles.imageQr}
            source={{
              uri: imageQr,
              headers: {
                Cookie: `hiperdino-auth = ${qrAccessToken}`,
                hdauth: `${qrAccessToken}`
              }
            }}
            resizeMode={'contain'}
            placeholderImage={localAssets.imgPlaceholder}
            placeholderColor={Color.white}
          />
        </View>
      </View>
    )
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }


  /** PRIVATE METHODS **/
  _goBack() {
    Routing.pop();
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  card: {
  },
  container: {
    marginTop: 0,
    padding: Style.PADDING,
  },
  containerButton: {
    marginTop: 20,
    marginBottom: 50,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerQR: {
    height: Style.DEVICE_HEIGHT * 0.8,
    margin: Style.PADDING,
    paddingTop: Style.PADDING,
    justifyContent: 'flex-start'
  },
  imageQr: {
    flex: 1,
    justifyContent: 'flex-start',
    width: '100%',
    height: '100%',
  },
  image: {
    width: '100%',
    height: 250
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ AppReducer, WalletReducer }) => {
  const { qrAccessToken, imagesBaseHost, imagesPaths, qrPaths, qr } = AppReducer;
  const {
    cardsData, cardName, cardNumber, cardType, cardTypesData, error,
    isCardNumberFromScanning, isDinoBP, isLoadingPostAssignCard, password
  } = WalletReducer;

  return {
    qrAccessToken, imagesBaseHost, imagesPaths, qrPaths, qr,
    cardsData, cardName, cardNumber, cardType, cardTypesData, error,
    isCardNumberFromScanning, isDinoBP, isLoadingPostAssignCard, password
  };
};

const mapStateToPropsAction = {
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletQrCardContainer);
