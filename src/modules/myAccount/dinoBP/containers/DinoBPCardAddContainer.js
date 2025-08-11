import React, { Component } from 'react';
import { Keyboard, Linking, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostDinoBPLogin,
  clearDataDinoBP,
  getDinoBpHomeUrl,
  getDinoBpResetUrl,
  getDinoBpLoginUrl,
  getDinoBpHomeText,
  setDinoBPState,
} from '../DinoBPActions';

// Components
import DinoBPForm from '../components/DinoBPForm';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import { Style } from 'resources/styles';
import { getAsset } from '../../../../resources/assets/assets';

class DinoBPCardAddContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
  };

  componentDidMount() {
    const { isLoginFromWallet, numberDinoBP } = this.props;
    if (isLoginFromWallet && numberDinoBP) {
      this.props.setDinoBPState({ prop: 'cardNumber', value: numberDinoBP });
    }
  }

  componentWillUnmount() {
    this._clearDataDinoBP();
  }

  render() {
    const {
      cardNumber,
      isLoginFromWallet,
      username,
      password,
      error,
      isLoadingDinoBP,
      isIntoMyAccount,
      planDinoBp,
    } = this.props;

    const dinoBpHomeUrl = getDinoBpHomeUrl(planDinoBp);
    const dinoBpResetUrl = getDinoBpResetUrl(planDinoBp);
    const dinoBpLoginUrl = getDinoBpLoginUrl(planDinoBp);
    const dinoBpHomeText = getDinoBpHomeText(planDinoBp);

    return (
      <View style={styles.container}>
        <DinoBPForm
          containerStyle={styles.containerForm}
          cardNumberValue={cardNumber}
          usernameValue={username}
          passwordValue={password}
          error={error}
          dinoBpHomeUrl={dinoBpHomeUrl}
          dinoBpResetUrl={dinoBpResetUrl}
          dinoBpHomeText={dinoBpHomeText}
          isLoading={isLoadingDinoBP}
          isIntoMyAccount={isIntoMyAccount}
          isLoginFromWallet={isLoginFromWallet}
          onRegister={() => this._onClickRegister(dinoBpLoginUrl)}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
          translation={this._loadFormTranslation()}
          assets={this.state.assets}
          showPassword={this.state.showPassword}
          setState={() =>
            this.setState({ showPassword: !this.state.showPassword })
          }
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  // _apiPostDinoBPCard = () => {
  //   this.props.apiPostDinoBPCard(this.props);
  // };

  _apiPostDinoBPLogin = () => {
    this.props.apiPostDinoBPLogin(this.props);
  };

  _clearDataDinoBP = () => {
    this.props.clearDataDinoBP();
  };

  _handleFormSubmit = () => {
    //const { isIntoMyAccount } = this.props;
    Keyboard.dismiss();

    // Clicked on DinoBP option into MyAccount
    // if (isIntoMyAccount) {
    //   this._apiPostDinoBPCard();
    //   return;
    // }

    // Clicked on DinoBP option into Checkout
    this._apiPostDinoBPLogin();
  };

  _handleValueChange = (prop, value) => {
    this.props.setDinoBPState({ prop, value });
  };

  _loadFormTranslation() {
    const { isIntoMyAccount } = this.props;
    const buttonName = isIntoMyAccount
      ? strings('button.saveCard')
      : strings('button.continue');

    return {
      cardNumberPlaceholder: strings('placeholder.card'),
      usernamePlaceholder: strings('placeholder.username'),
      passwordPlaceholder: strings('placeholder.password'),
      titleLogin: strings('title.loginDinoBP'),
      titleRegister: strings('title.registerDinoBP'),
      descriptionLogin: strings('dinoBP.description'),
      descriptionRegister: strings('dinoBP.descriptionRegister'),
      buttonContinue: buttonName,
      buttonRegister: strings('button.createAccount'),
    };
  }

  _onClickRegister = url => {
    Linking.openURL(url).catch(error =>
      console.error('An error occurred', error),
    );
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerForm: {
    paddingTop: Style.PADDING,
  },
});

const mapStateToProps = ({ AppReducer, DinoBPReducer, UserReducer }) => {
  const { planDinoBp } = AppReducer;
  const { cardNumber, username, password, error, isLoadingDinoBP } =
    DinoBPReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    planDinoBp,
    cardNumber,
    username,
    password,
    error,
    isLoadingDinoBP,
    accessToken,
    storeCode,
  };
};

const mapStateToPropsAction = {
  apiPostDinoBPLogin,
  clearDataDinoBP,
  setDinoBPState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(DinoBPCardAddContainer);
