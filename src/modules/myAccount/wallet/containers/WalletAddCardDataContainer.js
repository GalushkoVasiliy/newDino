import React, { Component } from 'react';
import { Button } from '@rneui/themed';

import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { apiPostWalletAssignCard, clearWalletCardType, clearWalletFormData, setWalletState } from "../WalletActions";

// Components
import { AsyncImage, Loading } from 'components';
import { GreenCard } from '../components/GreenCard';
import CardDataForm from '../components/CardDataForm';

// Containers

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { getAsset } from '../../../../resources/assets/assets';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import WalletManager from '../managers/WalletManager'
import DialogManager from '../../../../utils/managers/DialogManager';



class WalletAddCardDataContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false
  };

  componentWillUnmount() {
    this._clearWalletFormData();
  }

  render() {
    const { cardName, cardNumber, cardType, isDinoBP } = this.props;
    const cardLength = isDinoBP ? 16 : 13

    if (!cardType) {
      return (
        <>
          {this.renderLoading()}
        </>
      )
    }

    return (
      <ScrollView style={styles.container}>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('wallet.addNew', { cardName: cardName })}</Text>
        <GreenCard cardLength={cardLength} cardName={strings('wallet.cardUp', { cardName: cardName })} cardNumber={cardNumber} style={styles.card} />
        {this.renderForm()}
        {this.renderButton()}
        {this.renderInfo()}
      </ScrollView>
    );
  }

  renderButton() {
    const { isLoadingPostAssignCard } = this.props;

    return (
      <Button
        title={!isLoadingPostAssignCard ? strings('button.addCard') : ''}
        containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerButton]}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={[Buttons.buttonText, Texts.textColorWhite]}
        color={Color.white}
        loading={isLoadingPostAssignCard}
        loadingStyle={{
          textAlign: 'center',
          width: '100%',
        }}
        onPress={!isLoadingPostAssignCard ? () => this._onPressCardAdd() : null}
      />
    )
  }

  renderForm() {
    const { cardNumber, cardId, cardType, cardTypesData, isCardNumberFromScanning, isDinoBP, error, password } = this.props;
    const cardLength = isDinoBP ? 16 : 13;

    const cartType = WalletManager.getCardTypesDataById(cardTypesData, cardId)
    const pinRequired = WalletManager.getPinRequired(cartType)

    return (
      <CardDataForm
        card={cardNumber}
        password={password}
        error={error}
        onValueChange={this._handleValueChange}
        showPassword={this.state.showPassword}
        setState={() => this.setState({ showPassword: !this.state.showPassword })}
        assets={this.state.assets}
        cardLength={cardLength}
        isCardNumberFromScanning={isCardNumberFromScanning}
        pinRequired={pinRequired}
      />
    )
  }
  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  renderInfo() {
    const { cardId, cardType, cardTypesData } = this.props;

    const cartType = WalletManager.getCardTypesDataById(cardTypesData, cardId);
    const helpBanner = WalletManager.getHelpBanner(cartType);
    const helpText = WalletManager.getHelpText(cartType);

    if (helpBanner || helpText) {
      return (
        <View style={{ marginBottom: Style.PADDING2 }} >
          <Text style={[Texts.title, Texts.textColorPrimary]}>{strings("title.help")}</Text>
          <Text style={[Texts.textNormal, { marginBottom: Style.PADDING_LESS2 }]}>{helpText}</Text>
          <AsyncImage
            style={styles.image}
            source={{ uri: helpBanner }}
            resizeMode={'contain'}
          />
        </View>
      )
    }
  }

  /** PRIVATE METHODS **/
  _onPressCardAdd() {
    const { cardId, cardTypesData } = this.props;
    const cartType = WalletManager.getCardTypesDataById(cardTypesData, cardId)

    const acceptTermsRequired = WalletManager.getAcceptTermsRequired(cartType)
    const legalText = WalletManager.getLegalText(cartType)

    if (acceptTermsRequired) {
      return DialogManager.singleAlertTwoButtons(
        strings("wallet.legalConditions"),
        legalText,
        strings("button.cancel"),
        strings("button.accept"),
        () => { },
        () => { this.props.apiPostWalletAssignCard() }
      )
    }

    this.props.apiPostWalletAssignCard()
  }

  _clearWalletFormData() {
    this.props.clearWalletFormData();
  }

  _goBack() {
    Routing.pop();
  }

  _handleValueChange = (prop, value) => {
    this.props.setWalletState({ prop, value });
  };

}

/** STYLES **/
const styles = StyleSheet.create({
  card: {
    marginTop: 10,
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING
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
  image: {
    width: '100%',
    height: 250
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ WalletReducer }) => {
  const {
    cardsData, cardName, cardId, cardNumber, cardType, cardTypesData, error, isCardNumberFromScanning, isDinoBP, isLoadingPostAssignCard, password
  } = WalletReducer;
  return {
    cardsData, cardName, cardId, cardNumber, cardType, cardTypesData, error, isCardNumberFromScanning, isDinoBP, isLoadingPostAssignCard, password
  };
};

const mapStateToPropsAction = {
  apiPostWalletAssignCard,
  clearWalletFormData,
  setWalletState
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletAddCardDataContainer);
