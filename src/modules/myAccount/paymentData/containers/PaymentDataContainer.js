import React, { Component } from 'react';
import {FlatList, Keyboard, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {Button} from 'react-native-elements';

// Actions
import {
  apiDelCustomerCard,
  apiGetCustomerCards,
  apiGetUrlCardSave,
  apiPostCustomerCards,
  clearCustomerCardsState,
  setCustomerCardsState
} from 'modules/myAccount/paymentData/PaymentDataActions';

// Components
import { NoData, CardCheckoutItem, CheckBoxItem } from '../../../../components';
import NewCardForm from '../components/NewCardForm';
import Title from '../../../checkout/components/Title';

// Managers
import DialogManager from 'utils/managers/DialogManager';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles/index';
import Color from 'resources/values/Color';
import WebView from 'react-native-webview';
import SaveCardType from 'services/saveCard/SaveCardType';

const NEW_CARD_ID = '0';

class PaymentDataContainer extends Component {

  async componentDidMount() {
    await this._clearDataCustomerCards();
    this._apiGetCustomerCards();
    this._apiGetUrlCardSave()
  }

  render() {
    return (
      <KeyboardAwareScrollView
        style={styles.container}
        extraScrollHeight={Style.PADDING2}
      >
        <View>
        {this.renderCardData()}
        {/*this.renderButton()*/}
        </View>
      </KeyboardAwareScrollView>
    );
  }

  renderButton() {
    const { cardSelected, isLoading } = this.props;
    if (cardSelected === NEW_CARD_ID ) {
      return (
        <View>
          <Button
            title={!isLoading ? strings('button.save') : ''}
            containerViewStyle={Buttons.containerButtonAllWidth}
            buttonStyle={[Buttons.buttonPrimary, {marginBottom: Style.PADDING}]}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            color={Color.white}
            loading={isLoading}
            onPress={() => this._apiPostCustomerCards()}
          />
        </View>
      );
    }
    return <View/>
  }

  renderCardData() {
    const { cardSelected, data, isLoading } = this.props;

    return (
      <View>
        <Title
          title={strings('checkout.selectCard')}
        />
        <FlatList
          extraData={cardSelected}
          data={data}
          removeClippedSubviews={true}
          refreshing={isLoading}
          onRefresh={this._onFlatListRefresh}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={ ({ item }) => this._renderItem(item) }
          // ListEmptyComponent={!isLoading && this._renderEmptyList}
        />
        {this.renderNewCard()}
      </View>
    );
  }

  renderNewCard() {
    const { cardSelected, data } = this.props;
    return(
      <View>
        <View style={ [styles.containerItem, { borderBottomWidth: 0 }] }>
          <View style={styles.containerRow}>
            {this.renderCheckBox(NEW_CARD_ID)}
            <View style={styles.containerData}>
              <Text style={[
                Texts.textNormal,
                styles.text,
                {color: cardSelected === NEW_CARD_ID ? Color.second  : Color.gray }
              ]}>
                { data.length === 0 ? strings('button.saveCardForNextPurchases') : strings('button.saveNewCardForNextPurchases')  }
              </Text>
            </View>
          </View>
        </View>
        {
          cardSelected && cardSelected === NEW_CARD_ID
            ? this.renderWebview()
            : null
        }
      </View>
    )
  }

  renderCheckBox(value) {
    const { cardSelected } = this.props;
    return (
      <View style={styles.containerCheckBox}>
        <CheckBoxItem
          containerStyle={{marginTop: 0}}
          textStyle={styles.textCheckBox}
          value={cardSelected === value}
          onPress={() => this._onPressCheckBox(value)}
        />
      </View>
    )
  }

  renderFormCard() {
    const { cardDefault, cardHolder, cardNumber, cardExpireDate, cardCVV, error, isLoading } = this.props;
    return (
      <NewCardForm
        holder={cardHolder}
        number={cardNumber}
        expireDate={cardExpireDate}
        cvv={cardCVV}
        showCheckBox={false}
        checkBoxDefault={cardDefault}
        isLoading={isLoading}
        error={error}
        onSubmit={this._handleFormSubmit}
        onValueChange={this._handleValueChange}
      />
    );
  }

  renderWebview(){
    const {initUrl} = this.props;
    return(
      <View style={{flex:1, height: 800}}>
        <WebView
          startInLoadingState = { true }
          source={{uri: initUrl}}
          //renderLoading={this.state.loading}
          scrollEnabled={true}
          onNavigationStateChange={this._onNavigationStateChange.bind(this)}
          originWhitelist={['https://*', 'git://*']}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
    )
  }

  /** PRIVATE METHODS **/
  _apiDelCustomerCard = (cardId) => {
    this.props.apiDelCustomerCard(this.props, cardId);
  };

  _apiGetCustomerCards = () => {
    this.props.apiGetCustomerCards(this.props);
  };

  _apiGetUrlCardSave = async() => {
    await this.props.apiGetUrlCardSave(this.props, SaveCardType.account);
  };

  _apiPostCustomerCards = () => {
    this.props.apiPostCustomerCards(this.props);
  };

  _clearDataCustomerCards = async() => {
    await this.props.clearCustomerCardsState();
  };

  _handleValueChange = (prop, value) => {
    this.props.setCustomerCardsState({ prop, value });
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    this._apiPostCustomerCards();
  };

  _onFlatListRefresh = () => {
    this._apiGetCustomerCards();
  };

  _onPressCheckBox = (cardId) => {
    this._handleValueChange('cardSelected', cardId);
  };

  _onPressRemove = (cardId) => {
    DialogManager.singleAlertTwoButtons(
      strings('paymentData.deleteTitle'),
      strings('paymentData.deleteMessage'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => { this._apiDelCustomerCard(cardId) }
    );
  };

  _onNavigationStateChange (webViewState) {
    const { url } = webViewState;
    const { successUrl, failureUrl } = this.props;

    if (url.includes(successUrl)) {
      this._onPressCheckBox("");
      this._apiGetCustomerCards();
      this._apiGetUrlCardSave();
      DialogManager.singleAlert(strings("paymentData.add"));
    }

    if (url.includes(failureUrl)) {
      this._onPressCheckBox("");
      this._apiGetCustomerCards();
      this._apiGetUrlCardSave();
      DialogManager.singleAlert(strings("paymentData.notAdd"));
    }
  }

  _renderEmptyList = () => {
    return (
      <NoData
        textStyle={ [Texts.textNormal, Texts.alignCenter] }
      >
        {strings('paymentData.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item) => {
    return (
      <View style={styles.containerItem}>
        <CardCheckoutItem
          item={item}
          onPress={() => this._onPressRemove(item.card_id)}
        />
      </View>
    );
  };
}

const height = 100;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingRight: Style.PADDING,
    paddingLeft: Style.PADDING,
  },
  containerCheckBox: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 0,
  },
  containerData: {
    flex: 1,
    height: '100%',
    flexDirection: 'column',
    justifyContent: 'center',
    marginBottom: Style.PADDING_LESS4,
  },
  containerItem: {
    height: height,
    flexDirection: 'column',
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    marginBottom: Style.PADDING_LESS4,
  },
  containerRow: {
    flexDirection: 'row'
  },
  text: {
    color: Color.gray
  }
});

const mapStateToProps = ({ PaymentDataReducer, UserReducer, AppReducer }) => {
  const { cardDefault, cardExpireDate, cardHolder, cardNumber, cardSelected, cardCVV, data, isLoading, error,
    initUrl, successUrl, failureUrl  } = PaymentDataReducer;
  const { accessToken, storeCode } = UserReducer;
  const { paymentServiceProvider } = AppReducer;
  return {
    cardDefault, cardExpireDate, cardHolder, cardNumber, cardSelected, cardCVV, data, isLoading, error,
    initUrl, successUrl, failureUrl,
    accessToken, storeCode,
    paymentServiceProvider
  };
};

const mapStateToPropsAction = {
  apiDelCustomerCard,
  apiGetCustomerCards,
  apiGetUrlCardSave,
  apiPostCustomerCards,
  clearCustomerCardsState,
  setCustomerCardsState
};

export default connect(mapStateToProps, mapStateToPropsAction)(PaymentDataContainer);
