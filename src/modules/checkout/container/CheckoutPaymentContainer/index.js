import React, { Component } from 'react';
import { FlatList, Keyboard, Text, View, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { setCheckoutState } from 'modules/checkout/CheckoutAction';
import {
  apiDelCustomerCard,
  apiGetCustomerCards,
  apiGetUrlCardSave,
  apiPostCustomerCards,
} from 'modules/myAccount/paymentData/PaymentDataActions';
import { getCartTotal } from 'modules/cart/CartActions';

// Components
import { CardCheckoutItem, CheckBoxItem } from 'components';
import NewCardForm from 'modules/myAccount/paymentData/components/NewCardForm';
import Title from 'modules/checkout/components/Title';
import DinitosRewards from './DinitosRewards';
import WebView from 'react-native-webview';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import { configMethodPay } from 'modules/myAccount/paymentData/atributePaymentData/AtributePaymentData';
import SaveCardType from 'services/saveCard/SaveCardType';
import Color from 'resources/values/Color';
import { paymentStyles } from 'modules/checkout/styles';

const NEW_CARD_ID = '0';
const styles = paymentStyles;
class CheckoutPaymentContainer extends Component {
  async componentDidMount() {
    this._apiGetUrlCardSave();
  }

  render() {
    return (
      <View>
        <DinitosRewards />
        {this.renderView()}
      </View>
    );
  }

  renderCardData() {
    const { cardSelected, data, paymentServiceProvider } = this.props;

    // If no data => Select checkbox to add new card
    if (
      (!data || data.length === 0) &&
      paymentServiceProvider === configMethodPay.redsys
    ) {
      this._onPressCheckBox(NEW_CARD_ID);
    }

    return (
      <View style={styles.container}>
        <Title
          title={strings('checkout.titleCardData')}
          subtitle={strings('checkout.selectCard')}
        />
        <FlatList
          extraData={cardSelected}
          data={data}
          removeClippedSubviews={true}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
          // ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
        {paymentServiceProvider === configMethodPay.redsys
          ? this.renderNewCardResys()
          : this.renderNewCardPaytpv()}
      </View>
    );
  }

  renderCheckBox(value) {
    const { cardSelected } = this.props;
    return (
      <View style={styles.containerCheckBox}>
        <CheckBoxItem
          containerStyle={styles.checkoutBox}
          textStyle={styles.textCheckBox}
          value={cardSelected === value}
          checkedIcon={'circle'}
          uncheckedIcon={'circle-o'}
          onPress={() => this._onPressCheckBox(value)}
        />
      </View>
    );
  }

  renderFormCard() {
    const {
      cardDefault,
      cardHolder,
      cardNumber,
      cardExpireDate,
      cardCVV,
      error,
      isLoading,
    } = this.props;
    return (
      <NewCardForm
        holder={cardHolder}
        number={cardNumber}
        expireDate={cardExpireDate}
        cvv={cardCVV}
        checkBoxDefault={cardDefault}
        isLoading={isLoading}
        error={error}
        onSubmit={this._handleFormSubmit}
        onValueChange={this._handleValueChange}
      />
    );
  }

  renderFormCardPayTpv() {
    const { data, safeCard } = this.props;

    const checkBoxItem = (
      <View>
        <TouchableOpacity
          style={[styles.containerRow, styles.formCardPayTpv]}
          onPress={() => this._onPressSafeCheckBox(!safeCard)}>
          <View style={styles.containerCheckBox}>
            <CheckBoxItem
              containerStyle={styles.checkoutBox}
              textStyle={styles.textCheckBox}
              value={safeCard}
              checkedIcon={'circle'}
              uncheckedIcon={'circle-o'}
              onPress={() => this._onPressSafeCheckBox(!safeCard)}
            />
          </View>
          <View style={styles.containerData}>
            <Text
              style={[
                Texts.textNormal,
                styles.text,
                { color: safeCard ? Color.second : Color.gray },
              ]}>
              {/* data.length === 0 ? strings('button.iWantSave') : strings('button.iWantSaveNewCard') */}
              {data.length === 0
                ? strings('button.saveCardForNextPurchases')
                : strings('button.saveNewCardForNextPurchases')}
            </Text>
          </View>
        </TouchableOpacity>
      </View>
    );

    if (!safeCard) {
      return checkBoxItem;
    }

    return (
      <View>
        {checkBoxItem}
        {this.renderWebview()}
      </View>
    );
    /*return (
      <View>
        {checkBoxItem}

        <NewCardForm
          holder={cardHolder}
          number={cardNumber}
          expireDate={cardExpireDate}
          cvv={cardCVV}
          showCheckBox={false}
          checkBoxDefault={cardDefault}
          isLoading={isLoadingPaymentData}
          error={errorPaymentData}
          onSubmit={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
        />

        <Button
          title={!isLoadingPaymentData ? strings('button.save') : ''}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={[Buttons.buttonPrimary, {marginBottom: Style.PADDING}]}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          color={Color.white}
          loading={isLoadingPaymentData}
          onPress={() => this._apiPostCustomerCards()}

        />
      </View>
    );*/
  }

  renderNewCardResys() {
    const { cardSelected } = this.props;
    return (
      <View>
        <TouchableOpacity
          style={[
            styles.containerItem,
            styles.containerRow,
            styles.newCardResys,
          ]}
          onPress={() => this._onPressCheckBox(NEW_CARD_ID)}>
          {this.renderCheckBox(NEW_CARD_ID)}
          <View style={styles.containerData}>
            <Text
              style={[
                Texts.textNormal,
                styles.text,
                {
                  color:
                    cardSelected === NEW_CARD_ID ? Color.second : Color.gray,
                },
              ]}>
              {strings('checkout.labelNewCard')}
            </Text>
          </View>
        </TouchableOpacity>
        {cardSelected && cardSelected === NEW_CARD_ID
          ? this.renderFormCard()
          : null}
      </View>
    );
  }

  renderNewCardPaytpv() {
    const { cardSelected, postalCode, sopladeraPostcode } = this.props;

    if (postalCode === sopladeraPostcode) {
      return (
        <View style={{ marginBottom: Style.PADDING }}>
          {this.renderFormCardPayTpv()}
        </View>
      );
    }

    return (
      <View>
        {this.renderFormCardPayTpv()}

        <TouchableOpacity
          style={[
            styles.containerItem,
            styles.containerRow,
            styles.newCardPaytpv,
          ]}
          onPress={() => this._onPressCheckBox(NEW_CARD_ID)}>
          {this.renderCheckBox(NEW_CARD_ID)}
          <View style={styles.containerData}>
            <Text
              style={[
                Texts.textNormal,
                styles.text,
                {
                  color:
                    cardSelected === NEW_CARD_ID ? Color.second : Color.gray,
                },
              ]}>
              {/* data.length === 0 ? strings('checkout.labelNewCard') : strings('button.payWithAnotherCard') */}
              {strings('button.continueWithoutSavingCard')}
            </Text>
          </View>
        </TouchableOpacity>

        {/*
          cardSelected && cardSelected === NEW_CARD_ID
            ? this.renderFormCardPayTpv()
            : null
        */}
      </View>
    );
  }

  renderView = () => {
    const { redsysInAppLimit, cart } = this.props;
    const cartTotal = getCartTotal(cart);
    const cartTotalFloat = parseFloat(
      cartTotal.substring(0, cartTotal.length - 2).replace('.', ''),
    );
    const redsysInAppLimitFloat = parseFloat(redsysInAppLimit);

    if (
      redsysInAppLimitFloat !== 0 &&
      cartTotalFloat >= redsysInAppLimitFloat
    ) {
      return this.renderTextPaymentTPV();
    }
    return this.renderCardData();
  };

  renderWebview() {
    const { initUrl } = this.props;
    return (
      <View style={styles.webView}>
        <WebView
          startInLoadingState={true}
          source={{ uri: initUrl }}
          scrollEnabled={true}
          onNavigationStateChange={this._onNavigationStateChange.bind(this)}
          originWhitelist={['https://*', 'git://*']}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    );
  }

  renderTextPaymentTPV = () => {
    const { paymentRedirectAdvice } = this.props;
    return (
      <View style={styles.containerTextTPV}>
        <Text
          style={[Texts.textNormal, Texts.textColorSecond, Texts.alignCenter]}>
          {paymentRedirectAdvice}
        </Text>
      </View>
    );
  };

  /** PRIVATE METHODS **/
  _apiDelCustomerCard = cardId => {
    this.props.apiDelCustomerCard(this.props, cardId);
  };

  _apiGetCustomerCards = () => {
    this.props.apiGetCustomerCards(this.props);
  };

  _apiGetUrlCardSave = async () => {
    await this.props.apiGetUrlCardSave(this.props, SaveCardType.checkout);
  };

  _apiPostCustomerCards = () => {
    this.props.apiPostCustomerCards(this.props);
  };

  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this._apiPostCustomerCards();
  };

  _onPressCheckBox = cardId => {
    const { safeCard } = this.props;
    this._handleValueChange('cardSelected', cardId);

    if (safeCard) {
      this._handleValueChange('safeCard', false);
    }
  };

  _onNavigationStateChange(webViewState) {
    const { url } = webViewState;
    const { successUrl, failureUrl } = this.props;
    if (__DEV__) {
      console.log('url', url);
    }
    if (__DEV__) {
      console.log('urlOK', successUrl);
    }

    if (url.includes(successUrl)) {
      this._onPressCheckBox('');
      this._apiGetCustomerCards();
      this._apiGetUrlCardSave();
      DialogManager.singleAlert(strings('paymentData.add'));
    }

    if (url.includes(failureUrl)) {
      this._onPressCheckBox('');
      this._apiGetCustomerCards();
      this._apiGetUrlCardSave();
      DialogManager.singleAlert(strings('paymentData.notAdd'));
    }
  }

  _onPressSafeCheckBox = safeCard => {
    if (safeCard) {
      this._handleValueChange('safeCard', safeCard);
      this._handleValueChange('cardSelected', '');
    }
  };

  _onPressRemove = cardId => {
    DialogManager.singleAlertTwoButtons(
      strings('paymentData.deleteTitle'),
      strings('paymentData.deleteMessage'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        this._apiDelCustomerCard(cardId);
      },
    );
  };

  _renderItem = item => {
    return (
      <TouchableOpacity
        style={[styles.containerItem, styles.containerRow]}
        onPress={() => this._onPressCheckBox(item.card_id)}>
        {this.renderCheckBox(item.card_id)}
        <View style={styles.containerData}>
          <CardCheckoutItem
            item={item}
            onPress={() => this._onPressRemove(item.card_id)}
          />
        </View>
      </TouchableOpacity>
    );
  };
}

const mapStateToProps = ({
  AppReducer,
  CartReducer,
  CheckoutReducer,
  PaymentDataReducer,
  UserReducer,
}) => {
  const {
    cardDefault,
    cardExpireDate,
    cardHolder,
    cardNumber,
    cardSelected,
    cardCVV,
    error,
    safeCard,
  } = CheckoutReducer;
  const { data, isLoading, initUrl, successUrl, failureUrl } =
    PaymentDataReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const {
    redsysInAppLimit,
    paymentRedirectAdvice,
    paymentServiceProvider,
    sopladeraPostcode,
  } = AppReducer;
  const { cart } = CartReducer;

  return {
    cardDefault,
    cardExpireDate,
    cardHolder,
    cardNumber,
    cardSelected,
    cardCVV,
    error,
    data,
    isLoading,
    safeCard,
    initUrl,
    successUrl,
    failureUrl,
    accessToken,
    storeCode,
    postalCode,
    redsysInAppLimit,
    paymentRedirectAdvice,
    paymentServiceProvider,
    sopladeraPostcode,
    cart,
    isLoadingPaymentData: PaymentDataReducer.isLoading,
    errorPaymentData: PaymentDataReducer.error,
  };
};

const mapStateToPropsAction = {
  apiGetUrlCardSave,
  apiGetCustomerCards,
  apiDelCustomerCard,
  apiPostCustomerCards,
  setCheckoutState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutPaymentContainer);
