import React, { Component } from 'react';
import {StyleSheet, View} from 'react-native';
import { WebView } from 'react-native-webview';
import {connect} from 'react-redux';

// Actions
import {setCheckoutState, setCheckoutStep} from 'modules/checkout/CheckoutAction';
import {apiGetCustomerOrders} from '../../myAccount/orders/OrdersActions';
import {clearDataCart} from 'modules/cart/CartActions';
import {timeCancel} from 'modules/scheduleReservation/ScheduleReservationAction';


class CheckoutPaymentWebViewContainer extends Component {

  state={
    loading: false,
  };

  render() {
    const { paymentRedirectUrl } = this.props;
    return (
      <View style={styles.container}>
        <WebView
          startInLoadingState = { true }
          source={{uri: paymentRedirectUrl}}
          renderLoading={this.state.loading}
          scrollEnabled={true}
          onNavigationStateChange={this._onNavigationStateChange.bind(this)}
          originWhitelist={['https://*', 'git://*']}
        />
      </View>
    )
  };

  _onNavigationStateChange (webViewState) {
    const { url } = webViewState;
    const { checkoutFailureUrl, checkoutSuccessUrl } = this.props;

    if (url.includes(checkoutSuccessUrl)) {
      this._paymentFinishOK(true);
    }

    if (url.includes(checkoutFailureUrl)) {
      this._paymentFinishFail(false);
    }
  }

  _paymentFinishFail(value) {
    this.props.setCheckoutStep(4);
    this.props.setCheckoutState({ prop: 'paymentWhitTPV', value: value })
  }

  _paymentFinishOK(value){
    this.props.setCheckoutState({ prop: 'paymentWhitTPV', value: value });
    this.props.clearDataCart();
    this.props.timeCancel();
    //this.props.apiGetCustomerOrders(this.props);
    this.props.setCheckoutStep(4);
  }

  _setLogin (value) {
    this.setState({loading: value})
  }
}

const styles = StyleSheet.create({
  container: {
    flex:1,
  },
});



const mapStateToProps = ({ AppReducer, CheckoutReducer, UserReducer }) => {
  const { checkoutFailureUrl, checkoutSuccessUrl, redsysInAppLimit } = AppReducer;
  const { accessToken, storeCode } = UserReducer;
  const { paymentRedirectUrl } = CheckoutReducer;
  return {
    checkoutFailureUrl, checkoutSuccessUrl, redsysInAppLimit,
    accessToken, storeCode,
    paymentRedirectUrl
  }
};

const mapStateToPropsAction = {
  setCheckoutStep,
  setCheckoutState,
  timeCancel,
  clearDataCart,
  apiGetCustomerOrders
};

export default connect(mapStateToProps, mapStateToPropsAction)(CheckoutPaymentWebViewContainer);
