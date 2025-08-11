import React, { Component } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  setCheckoutState,
  setCheckoutStep,
} from 'modules/checkout/CheckoutAction';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';

class CheckoutHeaderStepsContainer extends Component {
  render() {
    return (
      <View style={styles.container}>
        {this.renderStep(1, strings('checkout.stepShipping'))}
        {this.renderStep(2, strings('checkout.stepPayment'))}
        {this.renderStep(3, strings('checkout.stepOrder'))}
      </View>
    );
  }

  renderStep(index, text) {
    const { checkoutStep, blackFridayStore } = this.props;

    const bgColorDefault = blackFridayStore
      ? Color.orangeBlackFriday
      : Color.second;
    const textColorDefault = blackFridayStore ? Color.black : Color.primary;

    const bgColor =
      checkoutStep && checkoutStep >= index
        ? bgColorDefault
        : Color.grayInputBorder;
    const textColor =
      checkoutStep && checkoutStep >= index
        ? textColorDefault
        : Color.grayInputBorder;

    return (
      <TouchableOpacity
        style={styles.containerStep}
        onPress={() => this._onPressStep(index)}
        disabled={checkoutStep && checkoutStep < index}>
        <View style={[styles.containerBadge, { backgroundColor: bgColor }]}>
          <Text
            style={[Texts.textSmall, Texts.textColorWhite, styles.textBadge]}>
            {index}
          </Text>
        </View>
        <Text style={[Texts.textSmall, styles.text, { color: textColor }]}>
          {text}
        </Text>
      </TouchableOpacity>
    );
  }

  /** PRIVATE METHODS **/
  _handleValueStep = step => {
    this.props.setCheckoutStep(step);
    this.props.setCheckoutStep(step);
  };

  _onPressStep = step => {
    const { checkoutStep, safeCard } = this.props;

    // Clicked on the same step => Do nothing
    if (checkoutStep === step) {
      return;
    }

    if (safeCard) {
      this.props.setCheckoutState({ prop: 'safeCard', value: false });
    }

    this._handleValueStep(step);
  };
}

const heightHeader = 50;
const badgeSize = heightHeader / 2.5;
const styles = StyleSheet.create({
  container: {
    height: heightHeader,
    flexDirection: 'row',
    backgroundColor: Color.white,
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerBadge: {
    width: badgeSize,
    height: badgeSize,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.second,
    borderRadius: badgeSize / 2,
  },
  containerStep: {
    height: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: Style.PADDING_LESS5,
  },
  textBadge: {
    textAlign: 'center',
  },
  text: {
    paddingLeft: Style.PADDING_LESS4,
  },
});

const mapStateToProps = ({ AppReducer, CheckoutReducer }) => {
  const { blackFridayStore } = AppReducer;
  const { checkoutStep, safeCard } = CheckoutReducer;
  return {
    blackFridayStore,
    checkoutStep,
    safeCard,
  };
};

const mapStateToPropsAction = {
  setCheckoutStep,
  setCheckoutState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutHeaderStepsContainer);
