import React, { Component } from 'react';
import { Keyboard, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
// import TouchID from 'react-native-touch-id';

// Actions
import {
  apiGetCartShipping,
  apiGetDoNotForget,
  apiGetPickupPoint,
  apiGetTaquilla,
  checkoutChangeStep,
  clearDataCheckout,
  setCheckoutState,
} from 'modules/checkout/CheckoutAction';
import { apiGetAddresses } from '../../myAccount/addresses/actions/AddressesActions';
import { apiGetCustomerCards } from 'modules/myAccount/paymentData/PaymentDataActions';
import { apiGetShop } from 'modules/shop/ShopActions';
import {
  apiGetWalletCards,
  apiGetWalletCardsWithRestrictions,
  apiGetWalletCheckoutInfo,
} from '../../myAccount/wallet/WalletActions';

// Containers
import CheckoutDoNotForget from './CheckoutDoNotForget';
import CheckoutHeaderCostContainer from './CheckoutHeaderCostContainer';
import CheckoutHeaderStepsContainer from './CheckoutHeaderStepsContainer';
import CheckoutHomeDeliveryContainer from './CheckoutHomeDeliveryContainer';
import CheckoutOrderStateContainer from './CheckoutOrderStateContainer';
import CheckoutPaymentContainer from './CheckoutPaymentContainer';
import CheckoutPaymentWebViewContainer from './CheckoutPaymentWebViewContainer';
import CheckoutShippingWayContainer from './CheckoutShippingWayContainer';
import CheckoutStorePickupContainer from './CheckoutStorePickupContainer';
import CheckoutStorePickupPointsContainer from './CheckoutStorePickupPointsContainer';
import CheckoutSummaryContainer from './CheckoutSummaryContainer';

//Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles/index';
import { Step } from '../CheckoutType';
import { optionalConfigObject } from '../../categories/AtributeCategories';
import Color from 'resources/values/Color';
import Routing from 'Routing';

import Analytics from 'services/analytics/Analytics';
import TagsAnalytics from 'services/analytics/TagsAnalytics';
import { apiGetMyScheduleReservation } from '../../scheduleReservation/ScheduleReservationAction';
import { searchMyShop } from '../../shop/managers/ManagerShop';
import CheckoutTaquillasContainer from './CheckoutTaquillasContainer';

class CheckoutContainer extends Component {
  state = {
    scrollView: null,
  };

  componentDidMount() {
    // this._clearDataCheckout();
    // this._apiGetCartShipping();
    // this._apiGetAddresses();
    //this._apiGetShops();
    //this._apiGetPickupPoints();
    this._apiGetWalletCheckoutInfo();
    this._apiGetWalletCards();
    this._apiGetWalletCardsWithRestrictions();
    this._getShop();
    this._apiGetSchedule();
    this._apiGetCustomerCards();
    this._setScheduleTime();
    this._apiGetDoNotForget();
    this._apiGetTaquilla();
  }

  render() {
    return this.renderView();
  }

  renderView() {
    const { checkoutStep, paymentRedirect } = this.props;
    const backgroundColor =
      checkoutStep === Step.THREE ? Color.graySoft : Color.white;

    // Checkout Payment state
    if (checkoutStep === Step.FOUR) {
      return <CheckoutOrderStateContainer />;
    }

    if (checkoutStep === Step.TWO && paymentRedirect === true) {
      return <CheckoutPaymentWebViewContainer />;
    }

    // Checkout Steps
    return (
      <View style={[styles.container, { backgroundColor }]}>
        {this.renderHeaderSteps()}
        {checkoutStep === Step.ONE ? this.renderHeaderCost() : null}
        <KeyboardAwareScrollView
          extraScrollHeight={Style.PADDING2}
          scrollIndicatorInsets={{ top: 1, bottom: 1 }}>
          <View style={styles.containerContent}>
            {this.renderContent()}
            {this.renderButton()}
            {this.renderDoNotForget()}
          </View>
        </KeyboardAwareScrollView>
      </View>
    );
  }

  renderButton() {
    const {
      blackFridayStore,
      isLoading: isLoadingCheckout,
      safeCard,
      sopladeraPostcode,
      postalCodeUser,
      isLoadingRewards,
      isLoadingTotalDinitosInCheckout,
      isLoadingAboutToExpireData,
    } = this.props;

    const isLoading = 
        isLoadingCheckout ||
        isLoadingRewards || 
        isLoadingTotalDinitosInCheckout ||
        isLoadingAboutToExpireData;

    let buttonStyle = Buttons.buttonPrimary;

    if (sopladeraPostcode === postalCodeUser) {
      buttonStyle = Buttons.buttonPrimarySopladera;
    }
    if (blackFridayStore) {
      buttonStyle = Buttons.buttonPrimaryBlackFriday;
    }

    if (!safeCard) {
      return (
        <Button
          title={!isLoading ? strings('button.continue') : ''}
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            { marginBottom: 20 },
          ]}
          textStyle={[
            styles.buttonText,
            blackFridayStore ? Color.textColorBlack : Texts.textColorWhite,
          ]}
          titleStyle={{
            textAlign: 'center',
            width: '100%',
          }}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          buttonStyle={[buttonStyle, { marginTop: 0 }]}
          color={blackFridayStore ? Color.black : Color.white}
          loading={isLoading}
          onPress={() => (!isLoading ? this._onPressContinue() : null)}
        />
      );
    }

    return <View />;
  }

  renderContent() {
    const { checkoutStep, checkBoxStorePickup } = this.props;

    // if (this.state.scrollView) {
    //   setTimeout(() => {
    //     this.state.scrollView.scrollTo({ x: 0, y: 0, animated: true });
    //   }, 200);
    // }

    // Step 3
    if (checkoutStep === Step.THREE) {
      return <CheckoutSummaryContainer />;
    }

    // Step 2
    if (checkoutStep === Step.TWO) {
      return <CheckoutPaymentContainer />;
    }

    // Step 1
    return (
      <View style={{ flex: 1 }}>
        {this.renderShippingWay()}
        {this.renderViewSteepOne()}
      </View>
    );
  }

  renderViewSteepOne() {
    const {
      checkBoxHomeDelivery,
      checkBoxStorePickup,
      checkBoxStorePickupPoints,
      checkBoxTaquillas,
    } = this.props;

    if (checkBoxHomeDelivery) {
      return <CheckoutHomeDeliveryContainer />;
    } else if (checkBoxStorePickup) {
      return <CheckoutStorePickupContainer />;
    } else if (checkBoxStorePickupPoints) {
      return <CheckoutStorePickupPointsContainer />;
    } else if (checkBoxTaquillas) {
      return <CheckoutTaquillasContainer />;
    }
  }

  renderHeaderCost() {
    return <CheckoutHeaderCostContainer />;
  }

  renderHeaderSteps() {
    return <CheckoutHeaderStepsContainer />;
  }

  renderShippingWay() {
    return <CheckoutShippingWayContainer />;
  }

  renderDoNotForget() {
    const { checkoutStep } = this.props;
    if (checkoutStep !== Step.ONE) {
      return <View />;
    }

    return <CheckoutDoNotForget />;
  }

  /** CALLBACKS **/
  _callBackLightBoxPasswordEnd = () => {
    if (__DEV__) console.log('_callBackLightBoxPasswordEnd');
    this.props.checkoutChangeStep(this.props, true);
  };

  /** PRIVATE METHODS **/
  _apiGetAddresses = () => {
    this.props.apiGetAddresses(this.props);
  };

  _apiGetCartShipping = () => {
    this.props.apiGetCartShipping(this.props);
  };

  _apiGetCustomerCards = () => {
    this.props.apiGetCustomerCards(this.props);
  };

  _apiGetDoNotForget = () => {
    this.props.apiGetDoNotForget(this.props);
  };

  _apiGetSchedule = async () => {
    this.props.apiGetMyScheduleReservation(this.props);
  };

  _apiGetTaquilla = async () => {
    this.props.apiGetTaquilla();
  };

  _apiGetPickupPoints = () => {
    this.props.apiGetPickupPoint(this.props);
  };

  _apiGetShops = () => {
    this.props.apiGetShop(this.props);
  };

  _apiGetWalletCards = () => {
    this.props.apiGetWalletCards();
  };

  _apiGetWalletCardsWithRestrictions = () => {
    this.props.apiGetWalletCardsWithRestrictions();
  };

  _apiGetWalletCheckoutInfo = () => {
    this.props.apiGetWalletCheckoutInfo();
  };

  _clearDataCheckout = () => {
    this.props.clearDataCheckout();
  };

  _analyticsCheckout = async () => {
    const { checkoutStep, storeCode } = this.props;
    if (checkoutStep === Step.ONE) {
      await Analytics.logEvent(
        TagsAnalytics.AnalyticsEventAddPaymentInfoStep1,
        { store_code: storeCode },
      );
    }
    if (checkoutStep === Step.TWO) {
      await Analytics.logEvent(
        TagsAnalytics.AnalyticsEventAddPaymentInfoStep2,
        { store_code: storeCode },
      );
    }
    if (checkoutStep === Step.THREE) {
      await Analytics.logEvent(
        TagsAnalytics.AnalyticsEventAddPaymentInfoStep3,
        { store_code: storeCode },
      );
    }
  };

  _authenticate() {
    const { passwordRememberLogin } = this.props;
    // return TouchID.authenticate('', optionalConfigObject)
    //   .then(() => {
    //     if (__DEV__) console.log('TouchID - Success: Authenticated!!');
    //     this.props.checkoutChangeStep(
    //       { ...this.props, password: passwordRememberLogin },
    //       true,
    //     );
    //   })
    //   .catch(error => {
    //     if (__DEV__) console.log('TouchID - Error: Not Authenticated!!');
    //     this._showPopupToGetPassword();
    //   });
  }

  _clickHandler() {
    const { passwordRememberLogin } = this.props;

    if (passwordRememberLogin) {
      // return TouchID.isSupported()
      //   .then(this._authenticate())
      //   .catch(error => {
      //     if (__DEV__) console.log('TouchID - Error: Not Supported!!');
      //     this._showPopupToGetPassword();
      //     // this.props.checkoutChangeStep(this.props);
      //   });
    }

    this._showPopupToGetPassword();
  }

  _getShop = () => {
    const { pickup, pickupPoints } = this.props;

    const pickupIsActive = pickup.active;
    const pickupPointsIsActive = pickupPoints.active;

    if (pickupIsActive) {
      this._apiGetShops();
    }

    if (pickupPointsIsActive) {
      this._apiGetPickupPoints();
    }
  };

  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressContinue = async () => {
    const { checkoutStep, cardSelected } = this.props;
    Keyboard.dismiss();

    await this._analyticsCheckout();

    if (checkoutStep === Step.ONE) {
      this._apiGetWalletCheckoutInfo();
    }

    if (
      checkoutStep === Step.TWO &&
      cardSelected !== '0' &&
      cardSelected !== ''
    ) {
      return this._clickHandler();
    }

    this.props.checkoutChangeStep(this.props);
  };

  _setScrollViewRef = scrollView => {
    if (this.state.scrollView === null) {
      this.setState({ scrollView });
    }
  };

  _setScheduleTime = () => {
    const { scheduleSelect, defaultPickupShop, data } = this.props;
    const idIsland = searchMyShop(data, defaultPickupShop);

    this._handleValueChange('scheduleDays', scheduleSelect);
    this._handleValueChange('scheduleHours', scheduleSelect);
    this._handleValueChange(
      'shop',
      defaultPickupShop && defaultPickupShop !== '0' ? defaultPickupShop : 0,
    );
    this._handleValueChange(
      'idIslandSelect',
      (idIsland && idIsland.island_id) || '',
    );
  };

  _showPopupToGetPassword = () => {
    Routing.route(Routing.lightBoxPassword, {
      callBackSuccess: this._callBackLightBoxPasswordEnd,
    });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerContent: {
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
});

const mapStateToProps = ({
  AppReducer,
  CartReducer,
  CheckoutReducer,
  UserReducer,
  ScheduleReservationReducer,
  UserExtraInfoReducer,
  ShopReducer,
  LoginRememberReducer,
  MyDinitosReducer,
}) => {
  const {
    address,
    addressSelected,
    cardCVV,
    cardDefault,
    cardExpireDate,
    cardHolder,
    cardNumber,
    cardSelected,
    city,
    checkoutStep,
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    comments,
    delivery,
    isLoading,
    namePickupOrder,
    safeAddress,
    safeCard,
    scheduleDays,
    scheduleHours,
    name,
    password,
    paymentRedirect,
    pickup,
    pickupPoints,
    pickupPointsSelect,
    phone,
    postalCode,
    province,
    shippingMethod,
    shop,
    surname,
    floor,
    door,
    number,
    dataTaquillaSelect,
    taquillas,
    rewardsCurrentSelection,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
  } = CheckoutReducer;
  const { isLoadingAboutToExpireData } = MyDinitosReducer;
  const { scheduleSelect } = ScheduleReservationReducer;
  const { accessToken, storeCode } = UserReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  const {
    blackFridayStore,
    redsysInAppLimit,
    paymentServiceProvider,
    sopladeraPostcode,
    blackFridayEnabled,
  } = AppReducer;
  const { cart } = CartReducer;
  const { data } = ShopReducer;
  const { passwordRememberLogin } = LoginRememberReducer;
  return {
    address,
    addressSelected,
    cardCVV,
    cardDefault,
    cardExpireDate,
    cardHolder,
    cardNumber,
    cardSelected,
    city,
    checkoutStep,
    checkBoxHomeDelivery,
    checkBoxStorePickup,
    checkBoxStorePickupPoints,
    checkBoxTaquillas,
    comments,
    delivery,
    isLoading,
    namePickupOrder,
    safeAddress,
    safeCard,
    scheduleDays,
    scheduleHours,
    name,
    password,
    paymentRedirect,
    pickup,
    pickupPoints,
    pickupPointsSelect,
    phone,
    postalCode,
    province,
    shippingMethod,
    shop,
    surname,
    floor,
    door,
    number,
    dataTaquillaSelect,
    taquillas,
    scheduleSelect,
    blackFridayEnabled,
    accessToken,
    storeCode,
    postalCodeUser: UserReducer.postalCode,
    defaultPickupShop,
    blackFridayStore,
    redsysInAppLimit,
    paymentServiceProvider,
    sopladeraPostcode,
    cart,
    data,
    passwordRememberLogin,
    rewardsCurrentSelection,
    isLoadingRewards,
    isLoadingTotalDinitosInCheckout,
    isLoadingAboutToExpireData,
  };
};

const mapStateToPropsAction = {
  apiGetAddresses,
  apiGetCartShipping,
  apiGetCustomerCards,
  apiGetDoNotForget,
  apiGetTaquilla,
  apiGetMyScheduleReservation,
  apiGetShop,
  apiGetPickupPoint,
  apiGetWalletCards,
  apiGetWalletCardsWithRestrictions,
  apiGetWalletCheckoutInfo,
  checkoutChangeStep,
  clearDataCheckout,
  setCheckoutState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutContainer);
