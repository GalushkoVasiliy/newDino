import React, { Component } from 'react';
import { FlatList, Keyboard, Text, View } from 'react-native';
import { Button } from 'react-native-elements';
import { connect } from 'react-redux';

// Actions
import {
  getBlackFriday,
  getBlackFridayInfo,
  getCartAnniversary,
  getCartAnniversaryInfo,
  getCartAppliedCoupons,
  getCartBPBalanceInfo,
  getCartBPBurnBPCard,
  getCartBPCanBurnBPCard,
  getCartBPCard,
  getCartBPDiscountAmount,
  getCartBPUseBPCard,
  getCartCouponCode,
  getCartCouponCodeHispamer,
  getCartCouponCodeHispamerDiscountAmount,
  getCartCouponCodeHispamerUse,
  getCartDiscount,
  getCartDiscountDescription,
  getCartHomaiCouponsList,
  getCartShipping,
  getCartSubtotal,
  getCartTotal,
  getCartTotalItems,
  getGiftCardDescription,
  getGiftCardDiscount,
} from 'modules/cart/CartActions';
import {
  apiPostCartCoupon,
  setCheckoutState,
} from 'modules/checkout/CheckoutAction';

import {
  getCouponsDiscountLabel,
  getCouponsExtraInfo,
  getCouponsIsActive,
  getCouponsTitle,
} from '../../../services/app/AppActions';
import {
  apiPostDinoBPBurn,
  apiPostDinoBPLoginRemove,
} from '../../myAccount/dinoBP/DinoBPActions';
import { apiGetWalletCheckoutInfo } from '../../myAccount/wallet/WalletActions.js';

// Components
import { CheckBoxItem, Loading } from 'components/index';
import { getItemCardNumberFourLastNumbers } from '../../myAccount/giftCard/GiftCardActions';
import { ApplyCardAmountSection } from '../../myAccount/wallet/components/ApplyCardAmountSection';
import { ApplyCouponDiscountSection } from '../components/ApplyCouponDiscountSection';
import DiscountBPForm from '../components/DiscountBPForm';
import DiscountCardCouponForm from '../components/DiscountCardCouponForm';
import DiscountForm from '../components/DiscountForm';
import Title from '../components/Title';

// Resources
import Routing from 'Routing';
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import CouponsManager from '../../myAccount/coupones/managers/CouponsManager';
import WalletManager from '../../myAccount/wallet/managers/WalletManager';
import {
  apiDeleteGiftCard,
  apiPostCartCouponHispamer,
} from '../CheckoutAction';
import { ProductsRewards } from '../components/CheckoutSummary';
import { summaryStyles } from '../styles';

const styles = summaryStyles;
class CheckoutSummaryContainer extends Component {
  componentDidMount() {
    // this._apiGetWalletCheckoutInfo()
  }

  render() {
    const { walletEnabled, walletShowInCheckout, homaiConfig } = this.props;
    const isWalletActiveInCheckout = walletEnabled && walletShowInCheckout;
    const isHomaiActiveInCheckout =
      CouponsManager.getEnabledCheckout(homaiConfig);

    return (
      <View>
        {this.renderHeader()}
        {this.renderSubTotal()}
        {isHomaiActiveInCheckout
          ? this.renderApplyCouponDiscountSection()
          : this.renderCouponForm()}
        {this.renderCouponCardHispamerForm()}
        {isWalletActiveInCheckout
          ? this.renderApplyCardDiscountSection()
          : this.renderDinoBP()}
        {/*this.renderGiftCards()*/}
        {this.renderTotal()}
      </View>
    );
  }

  renderApplyCardDiscountSection() {
    const {
      appliedCardsWithRestrictions,
      isLoadingGetCards,
      totalDiscountFormatted,
    } = this.props;

    return (
      <View style={styles.containerBlock}>
        {isLoadingGetCards ? (
          <View style={styles.containerBlockLoading}>
            <Loading transparent={true} visible={isLoadingGetCards} />
          </View>
        ) : (
          <ApplyCardAmountSection
            onPressButton={() =>
              Routing.route(Routing.myAccountWalletAssignCardList)
            }
            textButtonStyle={[styles.textButton]}
            totalDiscount={totalDiscountFormatted}
            appliedCardsWithRestrictions={appliedCardsWithRestrictions}
          />
        )}
      </View>
    );
  }

  renderApplyCouponDiscountSection() {
    const { cart, isLoadingGetCoupons } = this.props;
    const appliedCoupons = getCartAppliedCoupons(cart);
    return (
      <>
        <View style={styles.containerBlock}>
          {isLoadingGetCoupons ? (
            <View style={styles.containerBlockLoading}>
              <Loading transparent={true} visible={isLoadingGetCoupons} />
            </View>
          ) : (
            <ApplyCouponDiscountSection
              onPressButton={() =>
                Routing.route(Routing.appliedCoupons, { fromCheckout: true })
              }
              textButtonStyle={[styles.textButton]}
              appliedCoupons={appliedCoupons}
            />
          )}
        </View>
      </>
    );
  }

  renderGiftCard() {
    const { cart } = this.props;
    const discountAmount = getGiftCardDiscount(cart);
    const discountDescription = getGiftCardDescription(cart);

    if (!discountAmount || discountAmount === '0,00 €') {
      return null;
    }

    return (
      <View style={styles.containerCoupon}>
        <View style={styles.containerCouponRow}>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
            {discountDescription}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {discountAmount}
          </Text>
        </View>
      </View>
    );
  }

  renderCoupon() {
    const { cart } = this.props;
    const discountAmount = getCartDiscount(cart);
    const discountDescription = getCartDiscountDescription(cart);
    // const couponCode          = getCartCouponCode(cart);

    if (
      !discountAmount ||
      discountAmount.localeCompare('0,00\u00a0\u20ac') === 0
    ) {
      return null;
    }

    return (
      <View style={styles.containerCoupon}>
        <View style={styles.containerCouponRow}>
          <Text
            style={[Texts.textNormal, Texts.textColorSecond, styles.textRow]}>
            {discountDescription}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorSecond,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {discountAmount}
          </Text>
        </View>
      </View>
    );
  }

  renderCouponHispamer() {
    const { cart, hispamerCoupons } = this.props;
    const discountHispamerAmount =
      getCartCouponCodeHispamerDiscountAmount(cart);
    const discountHispamerUse = getCartCouponCodeHispamerUse(cart);
    const discountHispamerDescription =
      getCouponsDiscountLabel(hispamerCoupons);

    if (
      !discountHispamerUse ||
      !discountHispamerAmount ||
      discountHispamerAmount.localeCompare('0,00\u00a0\u20ac') === 0
    ) {
      return null;
    }

    return (
      <View style={styles.containerCoupon}>
        <View style={styles.containerCouponRow}>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
            {discountHispamerDescription}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {discountHispamerAmount}
          </Text>
        </View>
      </View>
    );
  }

  renderCouponHomait() {
    const { cart } = this.props;
    const appliedCouponsList = getCartHomaiCouponsList(cart);

    if (!appliedCouponsList || appliedCouponsList.length === 0) {
      return null;
    }

    return (
      <>
        {appliedCouponsList.map((coupon, index) => {
          const couponHomaiLabel = CouponsManager.getCouponHomaiLabel(coupon);
          const discountHomaiAmount =
            CouponsManager.getCouponHomaiAmount(coupon);
          return (
            <View key={index} style={styles.containerCoupon}>
              <View style={styles.containerCouponRow}>
                <Text
                  style={[
                    Texts.textNormal,
                    Texts.textColorSecond,
                    styles.textRow,
                  ]}>
                  {couponHomaiLabel}
                </Text>
                <Text
                  style={[
                    Texts.textNormal,
                    Texts.textColorSecond,
                    Texts.alignRight,
                    styles.textRowValue,
                  ]}>
                  {discountHomaiAmount}
                </Text>
              </View>
            </View>
          );
        })}
      </>
    );
  }

  renderCouponForm() {
    const { cart, coupon, isLoadingCoupon } = this.props;
    const couponCode = getCartCouponCode(cart);

    return (
      <View style={styles.containerBlock}>
        <DiscountForm
          couponValue={coupon}
          currentCoupon={couponCode}
          isLoading={isLoadingCoupon}
          onPress={this._handleFormSubmit}
          onValueChange={this._handleValueChange}
        />
      </View>
    );
  }

  renderCouponCardHispamerForm() {
    const { cart, couponHD, hispamerCoupons, isLoadingCouponHD } = this.props;
    const couponCodeHD = getCartCouponCodeHispamer(cart);
    const extraInfo = getCouponsExtraInfo(hispamerCoupons);
    const isActive = getCouponsIsActive(hispamerCoupons);
    const placeholder = getCouponsTitle(hispamerCoupons);

    if (!isActive) {
      return <View />;
    }

    return (
      <View style={styles.containerBlock}>
        <DiscountCardCouponForm
          placeholder={placeholder}
          couponValue={couponHD}
          currentCoupon={couponCodeHD}
          isLoading={isLoadingCouponHD}
          onPress={this._handleFormCouponHispamerSubmit}
          onValueChange={this._handleValueChange}
        />
        {extraInfo !== null && extraInfo.length > 0 && (
          <Text
            style={[Texts.textNormal, Texts.textColorGray, { marginTop: 15 }]}>
            {extraInfo}
          </Text>
        )}
      </View>
    );
  }

  renderDinoBP() {
    const { cart, isLoadingDinoBP } = this.props;
    const useBPCard = getCartBPUseBPCard(cart);

    // User not logged in DinoBP
    if (!useBPCard) {
      return (
        <View style={styles.containerBlock}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}>
            {strings('checkout.accessDinoBP')}
          </Text>
          <Button
            titleStyle={[Texts.textColorPrimary, styles.textButton]}
            title={strings('button.accessTheDinoBPPlan')}
            containerViewStyle={Buttons.containerButtonAllWidth}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            // textStyle={[Texts.textColorPrimary, styles.textButton]}
            disabledStyle={[
              Buttons.buttonWhitePrimaryBorder,
              Buttons.buttonWhitePrimaryBorderDisabled,
            ]}
            disabledTextStyle={[Texts.textNormal, Texts.textColorWhite]}
            onPress={() => this._onPressLoginDinoBP()}
          />
        </View>
      );
    }

    // User logged in DinoBP
    const dinoBPBalanceInfo = getCartBPBalanceInfo(cart);
    const dinoBPCard = getCartBPCard(cart);

    return (
      <View style={styles.containerBlock}>
        <Text
          style={[
            Texts.textNormal,
            Texts.textColorGray,
            { marginBottom: Style.PADDING },
          ]}>
          {strings('checkout.dinoBPPlan')}
        </Text>

        <DiscountBPForm
          value={dinoBPCard}
          placeholder={strings('placeholder.cardBP')}
          isLoading={isLoadingDinoBP}
          onPress={() => this._onPressRemoveDinoBP()}
          onValueChange={() => {}}
        />

        {/* DinoBP Balance Info */}
        <FlatList
          contentContainerStyle={{
            marginTop: Style.PADDING,
            marginBottom: Style.PADDING,
          }}
          data={dinoBPBalanceInfo}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => this._renderItem(item)}
        />

        {/* Checkbox DinoBP balance */}
        {this.renderDinoBPCheckBoxBalance()}
      </View>
    );
  }

  renderDinoBPCheckBoxBalance() {
    const { cart, isLoadingDinoBPCheckBox } = this.props;
    const dinoBPCanBurn = getCartBPCanBurnBPCard(cart);
    const dinoBPBurn = getCartBPBurnBPCard(cart);

    if (!dinoBPCanBurn) {
      return null;
    }

    return (
      <View
        style={styles.containerDinoBPBalance}
        pointerEvents={isLoadingDinoBPCheckBox ? 'none' : 'auto'}>
        <CheckBoxItem
          containerStyle={{ marginTop: 0 }}
          textStyle={Texts.textColorPrimary}
          text={strings('dinoBP.useDinoBPPoints')}
          value={dinoBPBurn}
          onPress={() => this._onPressBurnDinoBP(!dinoBPBurn)}
        />
        <View style={styles.containerLoading}>
          <Loading
            transparent={true}
            visible={isLoadingDinoBPCheckBox}
            size={'small'}
          />
        </View>
      </View>
    );
  }

  renderGiftCards() {
    const { cart, isLoadingGiftCard } = this.props;

    if (!cart.use_gift_card) {
      return (
        <View style={styles.containerBlock}>
          <Text style={[Texts.textNormal, Texts.textColorGray]}>
            {strings('checkout.addGiftCards')}
          </Text>
          <Button
            title={strings('button.selectGiftCards')}
            containerViewStyle={Buttons.containerButtonAllWidth}
            buttonStyle={Buttons.buttonWhitePrimaryBorder}
            titleStyle={[Texts.textColorPrimary, styles.textButton]}
            disabledStyle={[
              Buttons.buttonWhitePrimaryBorder,
              Buttons.buttonWhitePrimaryBorderDisabled,
            ]}
            disabledTextStyle={[Texts.textNormal, Texts.textColorWhite]}
            onPress={() => this._onPressSelectGiftCard()}
          />
        </View>
      );
    }

    if (cart.use_gift_card) {
      let data = {
        card_number: cart.gift_card,
      };

      let cardNumber = getItemCardNumberFourLastNumbers(data);

      return (
        <View style={styles.containerBlock}>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              { marginBottom: Style.PADDING },
            ]}>
            {strings('checkout.addGiftCards')}
          </Text>

          <DiscountBPForm
            value={cardNumber}
            placeholder={strings('placeholder.cardGiftTitle')}
            isLoading={isLoadingGiftCard}
            onPress={() => this._onPressRemoveGiftCard()}
            onValueChange={() => {}}
          />
        </View>
      );
    }
  }

  renderDinoBPDiscount() {
    const { cart } = this.props;
    const dinoBPBurnCard = getCartBPBurnBPCard(cart);
    const dinoBPDiscount = getCartBPDiscountAmount(cart);

    if (!dinoBPBurnCard) {
      return null;
    }

    return (
      <View style={styles.containerCoupon}>
        <View style={styles.containerCouponRow}>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
            {strings('placeholder.discountDinoBP')}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {dinoBPDiscount}
          </Text>
        </View>
      </View>
    );
  }

  renderHeader() {
    return (
      <View style={styles.containerBlock}>
        <Title
          title={strings('title.summary')}
          textTitleStyle={[Texts.titleBig, styles.title]}
        />
      </View>
    );
  }

  renderProductsTotal() {
    const { cart } = this.props;
    const subtotal = getCartSubtotal(cart);
    const totalItems = getCartTotalItems(cart);

    return (
      <View style={styles.containerProducts}>
        <View style={styles.containerSubtotalProducts}>
          <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
            {strings('checkout.labelProductsCost')}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              Texts.alignRight,
              styles.textRowValue,
            ]}>
            {subtotal}
          </Text>
        </View>
        <Text style={[Texts.textSmall, Texts.textColorGray]}>
          {strings('checkout.products', { count: totalItems })}
        </Text>
      </View>
    );
  }

  renderScratchAndWin() {
    const { cart } = this.props;
    const anniversaryInfo = getCartAnniversaryInfo(cart);
    const anniversary = getCartAnniversary(anniversaryInfo);

    if (!anniversary) {
      return <View />;
    }

    return (
      <View style={styles.containerScratchAndWin}>
        <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
          {anniversary.label}
        </Text>
        <Text
          style={[
            Texts.textNormal,
            Texts.textColorGray,
            Texts.alignRight,
            styles.textRowValue,
          ]}>
          {anniversary.value}
        </Text>
      </View>
    );
  }

  renderBackFriday() {
    const { cart } = this.props;
    const blackFridayInfo = getBlackFriday(cart);
    const blackFriday = getBlackFridayInfo(blackFridayInfo);

    if (!blackFridayInfo || !blackFriday.enable) {
      return <View />;
    }

    return (
      <View style={styles.containerBlackFriday}>
        <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
          {blackFriday.label}
        </Text>
        <Text style={[Texts.textSmall, Texts.textColorGray]}>
          {blackFriday.value}
        </Text>
      </View>
    );
  }

  renderBlackFridayInfo() {
    const { blackFridayStore, blackFridayStockAdviceMsg } = this.props;

    if (!blackFridayStore || !blackFridayStockAdviceMsg) {
      return;
    }

    return (
      <View style={styles.containerBlock}>
        <Text
          style={[Texts.textNormal, Texts.textColorGray, { marginTop: 15 }]}>
          {blackFridayStockAdviceMsg}
        </Text>
      </View>
    );
  }

  renderShipping() {
    const { cart } = this.props;
    const shipping = getCartShipping(cart);

    return (
      <View style={styles.containerSubtotalShipping}>
        <Text style={[Texts.textNormal, Texts.textColorGray, styles.textRow]}>
          {strings('checkout.labelManageAndShipping')}
        </Text>
        <Text
          style={[
            Texts.textNormal,
            Texts.textColorGray,
            Texts.alignRight,
            styles.textRowValue,
          ]}>
          {shipping}
        </Text>
      </View>
    );
  }

  renderSubTotal() {
    const { cart, rewardsPercentage, dinitosAccumulatedEnabled } = this.props;
    return (
      <View style={styles.containerBlock}>
        {this.renderProductsTotal()}
        {dinitosAccumulatedEnabled && (
          <ProductsRewards
            dinitosRewards={cart?.dinitos_rewards_quote}
            rewardsPercentage={rewardsPercentage}
          />
        )}
        {this.renderWalletDiscount()}
        {this.renderCouponHomait()}
        {this.renderCoupon()}
        {this.renderDinoBPDiscount()}
        {this.renderCouponHispamer()}
        {this.renderGiftCard()}
        {this.renderShipping()}
        {this.renderScratchAndWin()}
        {this.renderBackFriday()}
        {this.renderBlackFridayInfo()}
      </View>
    );
  }

  renderTotal() {
    const { cart, checkoutInfo } = this.props;

    const total = getCartTotal(cart);

    const isWalletGrandTotalEnabled =
      WalletManager.getWalletGrandTotalEnabled(checkoutInfo);
    const totalPayment = WalletManager.getTotalPaymentFormatted(checkoutInfo);
    const walletGrandTotalFormatted =
      WalletManager.getWalletGrandTotalFormatted(checkoutInfo);

    return (
      <View style={styles.containerTotal}>
        <View style={styles.containerSubtotalProducts}>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              styles.textRowSmaller,
            ]}>
            {strings('checkout.labelTotal')}
          </Text>
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorGray,
              Texts.alignRight,
              styles.textRowValueBigger,
              styles.textTotal,
            ]}>
            {total}
          </Text>
        </View>
        {isWalletGrandTotalEnabled ? (
          <>
            <View
              style={[
                {
                  flexDirection: 'row',
                  marginTop: Style.PADDING_LESS5,
                  alignItems: 'flex-end',
                },
              ]}>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorGray,
                  styles.textRow,
                  styles.textNormalWeight,
                ]}>
                {strings('checkout.totalAmountApplied')}
              </Text>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorGray,
                  Texts.alignRight,
                  styles.textRowValue,
                  styles.textNormalWeight,
                ]}>
                {totalPayment}
              </Text>
            </View>
            <View
              style={[
                {
                  flexDirection: 'row',
                  marginTop: Style.PADDING,
                  alignItems: 'flex-end',
                },
              ]}>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorGray,
                  styles.textRow,
                  styles.textNormalWeight,
                ]}>
                {strings('checkout.totalAmountToPay')}
              </Text>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorGray,
                  Texts.alignRight,
                  styles.textRowValue,
                ]}>
                {walletGrandTotalFormatted}
              </Text>
            </View>
          </>
        ) : (
          <View />
        )}
      </View>
    );
  }

  renderWalletDiscount() {
    const { appliedCards } = this.props;

    return (
      <>
        {appliedCards ? (
          appliedCards.map((cardInfo, index) => {
            const card = WalletManager.getCard(cardInfo);
            const discountAmount =
              WalletManager.getCardAmountFormatted(cardInfo);

            const isDiscount = WalletManager.getCardTypeIsDiscount(card);
            const cardDescription = WalletManager.getCardDescription(card);

            if (!isDiscount || !cardDescription || !discountAmount) {
              return <View />;
            }

            return (
              <View key={index} style={styles.containerCardDiscount}>
                <Text
                  style={[
                    Texts.textNormal,
                    Texts.textColorSecond,
                    styles.textRow,
                  ]}>
                  {cardDescription}
                </Text>
                <Text
                  style={[
                    Texts.textNormal,
                    Texts.textColorSecond,
                    Texts.alignRight,
                    styles.textRowValue,
                  ]}>
                  {'-' + discountAmount}
                </Text>
              </View>
            );
          })
        ) : (
          <View />
        )}
      </>
    );
  }

  /** PRIVATE METHODS **/
  _apiGetWalletCheckoutInfo = () => {
    this.props.apiGetWalletCheckoutInfo();
  };

  _apiPostCartCoupon = (couponCode, removeCoupon) => {
    this.props.apiPostCartCoupon(this.props, couponCode, removeCoupon);
  };

  _apiPostCartCouponHD = (couponCodeHispamer, removeCoupon) => {
    this.props.apiPostCartCouponHispamer(
      this.props,
      couponCodeHispamer,
      removeCoupon,
    );
  };

  _apiPostDinoBPBurn = burn => {
    this.props.apiPostDinoBPBurn(this.props, burn);
  };

  _apiPostDinoBPLoginRemove = () => {
    this.props.apiPostDinoBPLoginRemove(this.props);
  };

  _handleFormSubmit = () => {
    Keyboard.dismiss();
    const { cart, coupon } = this.props;
    const couponCode = getCartCouponCode(cart);
    let deleteCoupon = false;

    if (!coupon && !couponCode) {
      return;
    }

    // If exists coupon => Enable flag to delete
    if (couponCode && couponCode.length > 0) {
      deleteCoupon = true;
    }

    this._apiPostCartCoupon(coupon, deleteCoupon);
  };

  _handleFormCouponHispamerSubmit = () => {
    Keyboard.dismiss();
    const { cart, couponHD } = this.props;
    const couponCodeHD = getCartCouponCodeHispamer(cart);
    let deleteCouponHD = false;

    if (!couponHD && !couponCodeHD) {
      return;
    }

    // If exists couponHD => Enable flag to delete
    if (couponCodeHD && couponCodeHD.length > 0) {
      deleteCouponHD = true;
    }

    this._apiPostCartCouponHD(couponHD, deleteCouponHD);
  };

  _handleValueChange = (prop, value) => {
    this.props.setCheckoutState({ prop, value });
  };

  _onPressBurnDinoBP = burn => {
    this._apiPostDinoBPBurn(burn);
  };

  _onPressLoginDinoBP = () => {
    Routing.route(Routing.dinoBP);
  };

  _onPressSelectGiftCard = () => {
    const { cart } = this.props;
    const subtotal = getCartSubtotal(cart);
    Routing.route(Routing.listGifCar, { totalPrice: subtotal });
  };

  /*
  _onPressRemoveCoupon = () => {
    const { cart }   = this.props;
    const couponCode = getCartCouponCode(cart);
    this._apiPostCartCoupon(couponCode, true);
  };
  */
  _onPressRemoveDinoBP = () => {
    this._apiPostDinoBPLoginRemove();
  };

  _onPressRemoveGiftCard = () => {
    this.props.apiDeleteGiftCard();
  };

  _renderItem = item => {
    return (
      <View style={styles.containerItem}>
        <Text style={[Texts.textNormal, Texts.textColorGray]}>{'\u2022 '}</Text>
        <Text style={[Texts.textNormal, Texts.textColorGray]}>{item}</Text>
      </View>
    );
  };
}

const mapStateToProps = ({
  AppReducer,
  CartReducer,
  CheckoutReducer,
  CouponsReducer,
  DinoBPReducer,
  UserReducer,
  WalletReducer,
}) => {
  const {
    hispamerCoupons,
    homaiConfig,
    blackFridayStore,
    blackFridayStockAdviceMsg,
    walletEnabled,
    walletShowInCheckout,
    rewardsPercentage,
    dinitosAccumulatedEnabled,
  } = AppReducer;
  const { cart } = CartReducer;
  const {
    coupon,
    couponHD,
    isLoading,
    isLoadingCoupon,
    isLoadingCouponHD,
    isLoadingGiftCard,
  } = CheckoutReducer;
  const { isLoadingDinoBP, isLoadingDinoBPCheckBox } = DinoBPReducer;
  const { accessToken, storeCode } = UserReducer;
  const { isLoadingGetCoupons } = CouponsReducer;
  const {
    appliedCards,
    appliedCardsWithRestrictions,
    checkoutInfo,
    isLoadingGetCards,
    totalDiscountFormatted,
    userCards,
  } = WalletReducer;
  return {
    hispamerCoupons,
    homaiConfig,
    blackFridayStore,
    blackFridayStockAdviceMsg,
    walletEnabled,
    walletShowInCheckout,
    cart,
    coupon,
    isLoading,
    isLoadingCoupon,
    couponHD,
    isLoadingCouponHD,
    isLoadingGiftCard,
    isLoadingDinoBP,
    isLoadingDinoBPCheckBox,
    accessToken,
    storeCode,
    appliedCards,
    appliedCardsWithRestrictions,
    checkoutInfo,
    isLoadingGetCards,
    totalDiscountFormatted,
    userCards,
    isLoadingGetCoupons,
    rewardsPercentage,
    dinitosAccumulatedEnabled,
  };
};

const mapStateToPropsAction = {
  apiPostCartCoupon,
  apiPostCartCouponHispamer,
  apiPostDinoBPBurn,
  apiPostDinoBPLoginRemove,
  setCheckoutState,
  apiDeleteGiftCard,
  apiGetWalletCheckoutInfo,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(CheckoutSummaryContainer);
