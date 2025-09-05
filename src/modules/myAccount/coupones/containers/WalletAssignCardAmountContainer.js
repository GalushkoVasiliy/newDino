import React, { Component } from 'react';
import { Button } from '@rneui/themed';
import { Keyboard, FlatList, StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';

// Actions
import { apiGetWalletCardRestricts, apiPostWalletApplyCardAmount, apiPostWalletRemoveCardAmount, setWalletState } from "../WalletActions";
import {
  apiGetCart,
  getCartBPBalanceInfo,
  getCartBPCard,
  getCartBPUseBPCard,
  getCartTotal
} from "../../../cart/CartActions.js";
import { apiPostDinoBPLoginRemove } from '../../dinoBP/DinoBPActions.js';


// Components
import { Loading } from 'components';
import { TextInputLayoutItem } from 'components';

// Containers

// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { Forms } from 'resources/styles';
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import WalletManager from '../managers/WalletManager';


class WalletAssignCardAmountContainer extends Component {

  componentDidMount() {
    const { cardProps } = this.props;
    const { cardAppliedAmount, cardBalanceAmount } = cardProps;

    if (cardBalanceAmount) {
      const cardBalanceAmountFormatted = this._getFormatAmount(cardBalanceAmount);
      this._handleValueChange('cardAmountToApply', cardBalanceAmountFormatted)
    }

    if (cardAppliedAmount) {
      const cardAppliedAmountFormatted = this._getFormatAmount(cardAppliedAmount);
      this._handleValueChange('cardAmountToApply', cardAppliedAmountFormatted)
    }
  }

  componentWillUnmount() {
    this._clearWalletAmountFormData();
    this._apiGetCart();
  }

  render() {
    const { cardProps } = this.props;
    const { hasRestrict } = cardProps;

    return (
      <ScrollView style={styles.container}>
        {this.renderTexts()}
        {this.renderForm()}
        {this.renderHasRestrict(hasRestrict)}
        {this.renderButtons()}
      </ScrollView>
    );
  }

  renderButtons() {
    const { cardProps, isLoadingDinoBP, isLoadingPostApplyCardAmount, isLoadingPostRemoveCardAmount } = this.props;
    const { cardAppliedAmount, isDinoBP, isDiscount } = cardProps;

    const isLoadingRemove = isDinoBP ? isLoadingDinoBP : isLoadingPostRemoveCardAmount;
    const removeAction = isDinoBP ? () => this._apiPostDinoBPLoginRemove() : () => this._apiPostWalletRemoveCardAmount();
    const applyButtonText = isDiscount ? strings('button.applyDiscount') : strings('button.applyCardBalance');

    return (
      <View style={styles.containerButtons}>
        {!isDinoBP ?
          <Button
            title={!isLoadingPostApplyCardAmount ? applyButtonText : ''}
            containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerApplyButton]}
            buttonStyle={Buttons.buttonPrimary}
            textStyle={[Buttons.buttonText, Texts.textColorWhite]}
            color={Color.white}
            loading={isLoadingPostApplyCardAmount}
            titleStyle={{
              textAlign: 'center',
              width: '100%',
            }}
            loadingStyle={{
              width: '100%',
              textAlign: 'center',
            }}
            onPress={!isLoadingPostApplyCardAmount ? () => this._apiPostWalletApplyCardAmount() : null}
          />
          : <View />
        }
        {cardAppliedAmount || isDinoBP ?
          <Button
            title={!isLoadingRemove ? strings('wallet.removeCard') : ''}
            containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerRemoveButton]}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            textStyle={[Buttons.buttonText, Texts.textColorPrimary]}
            color={Color.primary}
            loading={isLoadingRemove}
            onPress={!isLoadingRemove ? removeAction : null}
          />
          :
          <View />
        }
        <TouchableOpacity style={[styles.cancelButton]} onPress={() => this._goBack()}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}> {strings('wallet.cancel')}</Text>
        </TouchableOpacity>
      </View>

    )
  }

  renderForm() {
    const { cardAmountToApply, cardProps, error } = this.props;
    const { isDinoBP, isDiscount } = cardProps;

    if (isDinoBP || isDiscount) {
      return;
    }

    return (
      <View style={[Forms.containerForm, Forms.widthFull]} >
        <View style={Forms.widthFull}>
          {/* Card amount */}
          <TextInputLayoutItem
            reference={(input) => this.cardAmountToApply = input}
            placeholder={strings('wallet.amount')}
            value={cardAmountToApply}
            field={'cardAmountToApply'}
            autoCapitalize={'none'}
            returnKey={'done'}
            keyboardType={'numeric'}
            error={error}
            onValueChange={this._handleValueChange}
            onPressCurrent={() => (this.cardAmountToApply) ? this.cardAmountToApply.focus() : {}}
            onSubmitting={() => Keyboard.dismiss()}
            maxLength={6}
          />
        </View>
      </View >

    )
  }

  renderHasRestrict(hasRestrict) {
    const { cardProps, isLoadingGetCardRestricts } = this.props;
    const { cardNumber, isDinoBP, isDiscount } = cardProps;

    if (isDinoBP, isDiscount) {
      return;
    }

    if (hasRestrict) {
      if (isLoadingGetCardRestricts) {
        return (
          <View
            style={{ padding: Style.PADDING_LESS5, backgroundColor: Color.lightBlue, borderRadius: 10, marginBottom: Style.PADDING }}
            onPress={() => { this._apiGetWalletCardRestricts(cardNumber) }} >
            <Text style={{ opacity: 0 }}>
              <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter]}>
                {strings("wallet.walletRestrictions")}
              </Text>
              <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter]}>
                {strings("wallet.walletRestrictionsSee")}
              </Text>
            </Text>
            <Loading visible={true} transparent={true} size={'small'} color={Color.black} />
          </View>
        )
      }

      return (
        <TouchableOpacity
          style={{ padding: Style.PADDING_LESS5, backgroundColor: Color.lightBlue, borderRadius: 10, marginBottom: Style.PADDING }}
          onPress={() => { this._apiGetWalletCardRestricts(cardNumber) }}
        >
          <Text>
            <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter]}>
              {strings("wallet.walletRestrictions")}
            </Text>
            <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter, { textDecorationLine: 'underline' }]}>
              {strings("wallet.walletRestrictionsSee")}
            </Text>
          </Text>
        </TouchableOpacity>
      )
    }

    return <View />

  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  renderTexts() {
    const { cardProps, cart, checkoutInfo } = this.props;
    const { cardBalanceAmount, cardName, isDinoBP, isDiscount } = cardProps;
    const dinoBPBalanceInfo         = getCartBPBalanceInfo(cart);
    const grandTotal                = getCartTotal(cart)
    const title                     = isDiscount ? strings('title.applyCardDiscount') : strings('title.applyCardAmount')
    const totalPayment              = WalletManager.getTotalPaymentFormatted(checkoutInfo)
    const walletGrandTotalFormatted = WalletManager.getWalletGrandTotalFormatted(checkoutInfo)

    if (isDinoBP) {
      return (
        <>
          <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{strings('title.applyDinoBP')}</Text>

          {/* DinoBP Balance Info */}
          <FlatList
            contentContainerStyle={{ marginTop: Style.PADDING, marginBottom: Style.PADDING }}
            data={dinoBPBalanceInfo}
            showsHorizontalScrollIndicator={false}
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => index.toString()}
            renderItem={({ item }) => {
              return (
                <View style={styles.containerItem}>
                  <Text style={[Texts.textNormal, Texts.textColorGray]}>{`\u2022 `}</Text>
                  <Text style={[Texts.textNormal, Texts.textColorGray]}>{item}</Text>
                </View>
              )
            }
            }
          />
        </>
      )
    }

    return (
      <>
        <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>{title}</Text>
        {
          isDiscount ?
            <View /> :
            <>
              <Text>
                <Text style={[Texts.textNormal, Texts.textColorGray]}>{strings('wallet.youHave')}</Text>
                <Text style={[Texts.textNormal, Texts.textColorBlack]}> {cardBalanceAmount}</Text>
                <Text style={[Texts.textNormal, Texts.textColorGray]}> {strings('wallet.availableInYour')}</Text>
                <Text style={[Texts.textNormal, Texts.textColorBlack]}> {strings('wallet.cardUp', { cardName: cardName })}</Text>
              </Text>
              <Text>
                <Text style={[Texts.textNormal, Texts.textColorGray]}>{strings('wallet.currentTotal')}</Text>
                <Text style={[Texts.textNormal, Texts.textColorBlack]}>{grandTotal}</Text>
              </Text>
              {totalPayment ?
                <Text>
                  <Text style={[Texts.textNormal, Texts.textColorGray]}>{strings('wallet.totalAmountApplied')}</Text>
                  <Text style={[Texts.textNormal, Texts.textColorBlack]}>{totalPayment}</Text>
                </Text>
                : <View />
              }
            </>
        }
      </>
    )
  }

  /** PRIVATE METHODS **/
  _apiGetCart() {
    this.props.apiGetCart(this.props);
  }

  _apiGetWalletCardRestricts(cardNumber) {
    this.props.apiGetWalletCardRestricts(cardNumber)
  }

  _apiPostDinoBPLoginRemove = () => {
    this.props.apiPostDinoBPLoginRemove(this.props);
  };

  _apiPostWalletApplyCardAmount() {
    const { cardProps } = this.props;
    this.props.apiPostWalletApplyCardAmount(cardProps)
  }

  _apiPostWalletRemoveCardAmount() {
    const { cardProps } = this.props;
    this.props.apiPostWalletRemoveCardAmount(cardProps)
  }

  _clearWalletAmountFormData() {
    this._handleValueChange('cardAmountToApply', '');
  }

  _getFormatAmount(amount) {
    let amountToFormat = amount.includes('€') ? amount.replace('€', '') : amount;
    amountToFormat = amount.includes(',') ? amountToFormat.replace(',', '.') : amountToFormat;

    const amountFormatted = parseFloat(amountToFormat).toFixed(2).replace('.', ',')
    return amountFormatted
  }

  _goBack() {
    Routing.pop();
  }

  _handleValueChange = (prop, value) => {
    this.props.setWalletState({ prop, value });
  };

  _onPressRemoveDinoBP = () => {
    this._apiPostDinoBPLoginRemove();
  };
}

/** STYLES **/
const styles = StyleSheet.create({
  cancelButton: {
    marginTop: 30,
    padding: Style.PADDING
  },
  card: {
    marginTop: 10,
  },
  container: {
    flex: 1,
    marginTop: 0,
    padding: Style.PADDING
  },
  containerApplyButton: {
    marginBottom: Style.PADDING_LESS5,
  },
  containerButtons: {
    flex: 1,
    alignItems: 'center',
  },
  containerItem: {
    flexDirection: 'row',
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerRemoveButton: {
  },
  image: {
    width: '100%',
    height: 250
  },
  textTitle: {
    color: Color.second,
    marginBottom: Style.PADDING
  },
});


const mapStateToProps = ({ CartReducer, DinoBPReducer, UserReducer, WalletReducer }) => {
  const {
    cardAmountToApply, checkoutInfo, error, isLoadingPostAssignCard, isLoadingPostApplyCardAmount, isLoadingPostRemoveCardAmount,
  } = WalletReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const { cart } = CartReducer;
  const { isLoadingDinoBP } = DinoBPReducer;


  return {
    cardAmountToApply, checkoutInfo, error, isLoadingPostAssignCard, isLoadingPostApplyCardAmount, isLoadingPostRemoveCardAmount,
    accessToken, storeCode, postalCode,
    cart,
    isLoadingDinoBP,
  };
};

const mapStateToPropsAction = {
  apiGetCart,
  apiGetWalletCardRestricts,
  apiPostDinoBPLoginRemove,
  apiPostWalletApplyCardAmount,
  apiPostWalletRemoveCardAmount,
  getCartBPUseBPCard,
  setWalletState
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletAssignCardAmountContainer);
