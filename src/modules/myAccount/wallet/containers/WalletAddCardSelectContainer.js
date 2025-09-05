import React, { Component } from 'react';
// import Icon from 'react-native-vector-icons/SimpleLineIcons';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { connect } from 'react-redux';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

// Actions
import {clearWalletCardType, setWalletState} from "../WalletActions";

// Components
import {AsyncImage, Loading} from 'components';

// Containers

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import WalletManager from '../managers/WalletManager'



class WalletAddCardSelectContainer extends Component {

  render() {
    const { cardName } = this.props;

    return (
      <ScrollView >
      <View style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
          <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('wallet.addNew', {cardName: cardName})}</Text>
        </Text>
        <Text style={[Texts.textNormal, Texts.textColorBlack]}>{strings('wallet.chooseTheBestWay')}</Text>
        <View style={[styles.buttonGroup]}>
          <TouchableOpacity style={styles.button} onPress={this._onPressScan}>
            <SimpleLineIcons color={Color.second} name={"camera"} size={40} />
            <Text style={[Buttons.buttonText, Texts.textColorSecond]}> {strings('wallet.takeAPicture')} </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={() => this._handleViewChange(Routing.myAccountWalletAddCardData)}>
            <SimpleLineIcons color={Color.second} name={"credit-card"} size={40} />
            <Text style={[Buttons.buttonText, Texts.textColorSecond]}> {strings('wallet.enterNumber')} </Text>
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={[styles.cancelButton]} onPress={() => this._goBack()}>
          <Text style={[Texts.title, {fontWeight: 'normal',}]}> {strings('wallet.cancel')} </Text>
        </TouchableOpacity>

        {this.renderInfo()}
      </View>
      </ScrollView>
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  renderInfo() {
    const { cardId, cardTypesData } = this.props;

    const cartType2 = WalletManager.getCardTypesDataById(cardTypesData, cardId);
    const helpBanner = WalletManager.getHelpBanner(cartType2);
    const helpText = WalletManager.getHelpText(cartType2);

    if (helpBanner || helpText) {
      return (
        <View style={{ marginBottom: Style.PADDING2 }} >
          <Text style={[Texts.title, Texts.textColorPrimary]}>{strings("title.help")}</Text>
          <Text style={[Texts.textNormal, { marginBottom: Style.PADDING_LESS2 }]}>{helpText}</Text>
          { helpBanner ? <AsyncImage
            style={styles.image}
            source={{uri: helpBanner}}
            resizeMode={'contain'}
          /> : <View/>}
        </View>
      )
    }
  }

  /** PRIVATE METHODS **/
  _callbackScan = (data) => {
    this.props.setWalletState({ prop: "cardNumber", value: data });
    this.props.setWalletState({ prop: "isCardNumberFromScanning", value: true });

    Routing.pop();
    this._handleViewChange(Routing.myAccountWalletAddCardData)
  };

  _clearWalletCardType() {
    this.props.clearWalletCardType();
  }

  _onPressScan = () => {
    Routing.route(Routing.scan, {
      type:      'push',
      modalInfo: false,
      isProduct: true,
      descriptionText: strings('wallet.scanDescriptionCard'),
      callback:  this._callbackScan
    });
  };

  _goBack() {
    Routing.pop();
  }

  _handleViewChange(route) {
    Routing.route(route)
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  button: {
    backgroundColor: 'white',
    borderColor: Color.second,
    borderWidth: 1,
    borderRadius: 10,
    paddingVertical: Style.PADDING,
    width: '48%',
    textAlign: 'center',
    alignItems: 'center'
  },
  buttonGroup: {
    flexDirection: 'row',
    marginTop: 40,
    justifyContent: 'space-between'
  },
  cancelButton: {
    marginTop: 40,
    marginLeft: 'auto',
    marginRight: 'auto',
    padding: Style.PADDING,
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  textTitle: {
    color: Color.second,
  },
  image: {
    width: '100%',
    height: 250
  },
});


const mapStateToProps = ({ WalletReducer }) => {
  const { cardsData, cardName, cardId, cardTypesData } = WalletReducer;
  return { cardsData, cardName,cardId, cardTypesData };
};

const mapStateToPropsAction = {
  clearWalletCardType,
  setWalletState
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletAddCardSelectContainer);
