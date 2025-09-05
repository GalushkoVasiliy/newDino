import React, { Component } from 'react';
import {
  Image,
  NativeModules,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';
// Actions
import {
  setCheckoutStep,
  seeOrder,
  setCheckoutState,
} from 'modules/checkout/CheckoutAction';

// Components
import ReplacementCriteriaContainer from '../../myAccount/replacementCriteria/ReplacementCriteriaContainer';

// Resources
import { localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import Analytics from 'services/analytics/Analytics';
import TagsAnalytics from 'services/analytics/TagsAnalytics';
import { getCartTotal } from 'modules/cart/CartActions';

class CheckoutOrderStateContainer extends Component {
  state = {
    replacementCriteriaSuccess: false,
  };

  async componentDidMount() {
    const {
      cart,
      orderId,
      orderIncrementId,
      paymentWhitTPV,
      paymentRedirect,
      storeCode,
    } = this.props;
    if (
      (paymentRedirect && paymentWhitTPV === false) ||
      (!orderId && !orderIncrementId)
    ) {
      return;
    }

    const total = getCartTotal(cart);
    await Analytics.AnalyticsEventEcommercePurchase(orderId, total, storeCode);
  }

  componentWillUnmount() {
    this._clearErrorMessage();
  }
  render() {
    return this.renderView();
  }

  renderView() {
    const { orderId, orderIncrementId, paymentWhitTPV, paymentRedirect } =
      this.props;

    if (paymentRedirect && paymentWhitTPV === false) {
      return this.renderCheckoutError();
    }

    // Checkout Error
    if (!orderId && !orderIncrementId) {
      return this.renderCheckoutError();
    }

    // Checkout Success
    return this.renderCheckoutSuccess();
  }

  renderButtons() {
    const {
      orderId,
      orderIncrementId,
      paymentWhitTPV,
      paymentRedirect,
      isLoading,
    } = this.props;

    let buttonText = strings('button.seeOrder');
    let onPress = this._onPressSeeOrder;

    // Checkout Error
    if (!orderId && !orderIncrementId) {
      buttonText = strings('button.seeOrder');
      onPress = this._onPressSeeOrder;
    }

    if (paymentRedirect) {
      if (paymentWhitTPV === false) {
        buttonText = strings('button.retry');
        onPress = this._onPressRetry;
      }
    } else {
      if (!orderId && !orderIncrementId) {
        buttonText = strings('button.retry');
        onPress = this._onPressRetry;
      }
    }

    return (
      <View style={styles.containerButtons}>
        <Button
          title={!isLoading ? buttonText : ''}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={[Buttons.buttonWhitePrimaryBorder, { marginTop: 0 }]}
          titleStyle={[Buttons.buttonTextBold, Texts.textColorPrimary, {width: '100%'}]}
          color={Color.primary}
          loading={isLoading}
          onPress={!isLoading ? () => onPress() : null}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
        />
        <Button
          title={strings('button.continueShopping')}
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={Buttons.buttonPrimary}
          titleStyle={[Buttons.buttonTextBold, Texts.textColorWhite, {width: '100%'}]}
          onPress={() => this._onPressContinueShopping()}
        />
      </View>
    );
  }

  renderCheckoutError() {
    const { message } = this.props;
    return (
      <View style={styles.container}>
        {/* Content */}
        <View style={styles.containerContent}>
          <Image
            style={styles.image}
            source={localAssets.imgCheckoutError}
            resizeMode={'contain'}
          />
          {/* Texts */}
          <Text style={[Texts.title, Texts.alignCenter, styles.textError]}>
            {strings('checkout.error.payment')}
          </Text>
          <Text
            style={[
              Texts.title,
              Texts.textColorSecond,
              Texts.alignCenter,
              styles.textDescription,
            ]}>
            {message
              ? strings('checkout.error.restrictions')
              : strings('checkout.error.paymentDescription')}
          </Text>
          <Text
            style={[
              Texts.textSmall,
              Texts.textColorGray,
              Texts.alignCenter,
              styles.textNoPayment,
            ]}>
            {message ? message : strings('checkout.notifyNoPaymentDone')}
          </Text>
        </View>

        {/* Buttons */}
        {this.renderButtons()}
      </View>
    );
  }

  renderCheckoutSuccess() {
    const { appAndroidRating, appIosRating } = this.props;
    const { InAppReview } = NativeModules;

    if (
      (Platform.OS === 'android' && appAndroidRating) ||
      (Platform.OS === 'ios' && appIosRating)
    ) {
      InAppReview.rate((response, error) => {
        console.log('response', response);
        console.log('error', error);
      });
    }

    return (
      <ScrollView>
        <View style={styles.container}>
          {/* Content */}
          <View style={styles.containerContent}>
            <Image
              style={styles.image}
              source={localAssets.imgCheckoutSuccess}
              resizeMode={'contain'}
            />
            {/* Texts */}
            <Text
              style={[
                Texts.title,
                Texts.textColorSecond,
                styles.textDescription,
              ]}>
              {strings('checkout.paymentSuccess')}
            </Text>

            {/* Replacement criteria */}
            {this.renderReplacementCriteria()}
          </View>

          {/* Buttons */}
          {this.renderButtons()}
        </View>
      </ScrollView>
    );
  }

  renderReplacementCriteria() {
    // Replacement criteria updated successfully
    if (this.state.replacementCriteriaSuccess) {
      return (
        <View style={styles.containerReplacementCriteria}>
          <Text style={[Texts.title, Texts.textColorSecond]}>
            {strings('checkout.replacementCriteriaSuccess')}
          </Text>
          <Text>
            <Text
              style={[Texts.textNormal, Texts.textColorGray, styles.textInfo]}>
              {strings('checkout.replacementCriteriaSuccessInfo')}
            </Text>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorSecond,
                { textDecorationLine: 'underline' },
              ]}
              onPress={() => {
                Routing.route(Routing.drawer, { type: 'reset' });
                Routing.route(Routing.replacementCriteria);
              }}>
              {strings('title.replacementCriteria')}
            </Text>
          </Text>
        </View>
      );
    }

    // Form to change Replacement criteria
    return (
      <View style={styles.containerReplacementCriteria}>
        <Text style={[Texts.title, Texts.textColorGray]}>
          {strings('title.replacementCriteria')}
        </Text>
        <ReplacementCriteriaContainer
          containerStyle={{ padding: 0 }}
          callBackEnd={() => this._onReplacementCriteriaEnd()}
        />
      </View>
    );
  }

  /** CALLBACKS **/
  _onReplacementCriteriaEnd = () => {
    this.setState({
      replacementCriteriaSuccess: true,
    });
  };

  /** PRIVATE METHODS **/
  _clearErrorMessage = () => {
    this.props.setCheckoutState({ prop: 'message', value: '' });
  };

  _handleValueStep = step => {
    this.props.setCheckoutStep(step);
  };

  _onPressContinueShopping = () => {
    Routing.route(Routing.drawer, { type: 'reset' });
  };

  _onPressRetry = () => {
    const { checkoutStep } = this.props;
    this._handleValueStep(checkoutStep - 1);
    this.props.setCheckoutState({ prop: 'paymentRedirect', value: false });
  };

  _onPressSeeOrder = () => {
    const { orderIncrementId, orders } = this.props;
    this.props.seeOrder(orders, orderIncrementId);
  };
}

const imageSize = Style.DEVICE_WIDTH / 5;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerButtons: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerContent: {
    flex: 0.7,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerReplacementCriteria: {
    flex: 1,
    justifyContent: 'center',
    borderColor: Color.lightGrey,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
    marginTop: Style.PADDING2,
    marginBottom: Style.PADDING2,
    paddingTop: Style.PADDING2,
    paddingBottom: Style.PADDING2,
  },
  image: {
    width: '100%',
    height: imageSize,
  },
  textCriteriaSuccess: {
    width: '100%',
    textAlign: 'left',
  },
  textDescription: {
    marginTop: Style.PADDING,
    marginBottom: 0,
  },
  textError: {
    color: Color.redError,
    marginTop: Style.PADDING,
  },
  textNoPayment: {
    marginTop: Style.PADDING,
    paddingHorizontal: Style.PADDING,
  },
});

const mapStateToProps = ({
  AppReducer,
  CheckoutReducer,
  OrdersReducer,
  CartReducer,
  UserReducer,
}) => {
  const { appAndroidRating, appIosRating } = AppReducer;
  const {
    checkoutStep,
    message,
    orderId,
    orderIncrementId,
    paymentWhitTPV,
    paymentRedirect,
  } = CheckoutReducer;
  const { orders, isLoading } = OrdersReducer;
  const { cart } = CartReducer;
  const { storeCode } = UserReducer;
  return {
    appAndroidRating,
    appIosRating,
    checkoutStep,
    message,
    orderId,
    orderIncrementId,
    paymentWhitTPV,
    paymentRedirect,
    orders,
    isLoading,
    cart,
    storeCode,
  };
};

const mapStateToPropsAction = {
  setCheckoutStep,
  setCheckoutState,
  seeOrder,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutOrderStateContainer);
