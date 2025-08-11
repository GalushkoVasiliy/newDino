import React, { Component } from 'react';
import { StyleSheet, Text, View, FlatList, Platform, TouchableOpacity } from 'react-native';
import { Button, Divider } from 'react-native-elements';
import { connect } from 'react-redux';

// Actions
import {
  apiGetWalletCards,
  setWalletState
} from "../WalletActions";
import { getCartBPUseBPCard, } from "../../../cart/CartActions.js";

// Components
import {Loading, NoData} from 'components';
import { ImageCard } from '../components/ImageCard';

// Containers

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import WalletManager from '../managers/WalletManager'


class WalletAssignCardListContainer extends Component {
  _hasUnmounted = false;
  state = {
    userCards: null
  }

  constructor(props) {
    super(props);
    this._apiGetWalletCards();
  }

  componentDidMount() {
    this._apiGetWalletCards('then');
  }

  componentWillUnmount() {
    this._hasUnmounted = true;
  }

  render() {

    if (this.state.userCards === null) {
      return this.renderLoading();
    }

    return this.renderContent();
  }

  renderAmountCard(props) {
    const { cardAppliedAmountFormatted, cardBalanceAmount, cardName } = props

    return (
      <>
        {/* Available Amount */}
        <View style={styles.containerAmount}>
          <View style={{ flex: 0.70 }}>
            <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}>
              {strings('wallet.availableInYourCard', { cardName: cardName })}
            </Text>
          </View>
          <View style={{ display: 'flex', flexDirection: 'row', flex: 0.3, justifyContent: 'flex-end' }}>
            <Text style={[Texts.title, Texts.alignLeft, Texts.textFontWeightBold, Texts.textColorBlack]}>
              {cardBalanceAmount}
            </Text>
          </View>
        </View>
        {/* Applied Amount */}
        {cardAppliedAmountFormatted ?
          <View style={styles.containerAmount}>
            <View style={{ flex: 0.70 }}>
              <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}>
                {strings('wallet.amountApplied')}
              </Text>
            </View>
            <View style={{ display: 'flex', flexDirection: 'row', flex: 0.3, justifyContent: 'flex-end' }}>
              <Text style={[Texts.title, Texts.alignLeft, Texts.textFontWeightBold, Texts.textColorSecond]}>
                {cardAppliedAmountFormatted}
              </Text>
            </View>
          </View>
          : <View />
        }
        {this.renderRedirectButton(props)}
      </>
    )
  }

  renderContent() {
    const { userCards } = this.props;

    if (!userCards || userCards.length === 0) {
      return this._renderEmptyList();
    }

    return (
      <View>
        <FlatList
          data={userCards}
          extraData={this.state}
          ItemSeparatorComponent={() => <Divider style={styles.containerDivider} />}
          keyExtractor={item => item.id}
          ListHeaderComponent={() => {
            return <Text style={[Texts.title, Texts.alignLeft, styles.textTitle]}>
              {strings('title.applyCardAmount')}
            </Text>
          }}
          ListHeaderComponentStyle={styles.header}
          renderItem={({ item, index }) => this.renderItem(item, index)}
          ListEmptyComponent={this._renderEmptyList}
        />
      </View>
    );
  }



  renderDinoBP(props) {
    const { cart } = this.props;
    const { cardBalanceAmount, cardAppliedAmountFormatted, cardName, cardNumber } = props
    const useBPCard = getCartBPUseBPCard(cart);

    const buttonText = useBPCard ? strings('button.seeCard', { cardName: cardName }) : strings('button.addDinoBpCard')
    const mainText = !cardBalanceAmount || cardBalanceAmount === '0,00€' ? strings('wallet.noAvailableBalance') : strings('wallet.availableInYourCard', { cardName: cardName })
    const mainTextFlexStyle = !cardBalanceAmount || cardBalanceAmount === '0,00€' ? 1 : 0.70

    return (
      <>
        {/* User logged in DinoBP */}
        {useBPCard ?
          <>
            {/* Available Amount */}
            <View style={styles.containerAmount} >
              <View style={{ flex: mainTextFlexStyle }}>
                <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}> {mainText} </Text>
              </View>
              {cardBalanceAmount && cardBalanceAmount !== '0,00€' ?
                <View style={{ display: 'flex', flexDirection: 'row', flex: 0.3, justifyContent: 'flex-end' }}>
                  <Text style={[Texts.title, Texts.alignLeft, Texts.textFontWeightBold, Texts.textColorBlack]}>
                    {cardBalanceAmount}
                  </Text>
                </View>
                : <View />
              }
            </View >

            {/* Applied Amount */}
            {cardAppliedAmountFormatted ?
              <View style={styles.containerAmount}>
                <View style={{ flex: 0.70 }}>
                  <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}>
                    {strings('wallet.amountApplied')}
                  </Text>
                </View>
                <View style={{ display: 'flex', flexDirection: 'row', flex: 0.3, justifyContent: 'flex-end' }}>
                  <Text style={[Texts.title, Texts.alignLeft, Texts.textFontWeightBold, Texts.textColorSecond]}>
                    {cardAppliedAmountFormatted}
                  </Text>
                </View>
              </View>
              : <View />
            }
          </>
          : <View />
        }

        <Button
          title={buttonText}
          containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerButton]}
          buttonStyle={Buttons.buttonWhitePrimaryBorder}
          textStyle={[Buttons.buttonText, Texts.textColorPrimary, { fontWeight: 'bold' }]}
          color={Color.white}
          onPress={() => useBPCard ? this._redirectToApplyCardAmountForm(props) : this._redirectToDinoBP(Routing.myAccountDinoBPCardAdd, { isLoginFromWallet: true, numberDinoBP: cardNumber })}
        />
      </>
    )
  }

  renderDiscountCard(props) {
    const { cardAppliedAmountFormatted } = props

    return (
      <>
        {/* Applied Amount */}
        {cardAppliedAmountFormatted ?
          <View style={styles.containerAmount}>
            <View style={{ flex: 0.70 }}>
              <Text style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}>
                {strings('wallet.discountApplied')}
              </Text>
            </View>
            <View style={{ display: 'flex', flexDirection: 'row', flex: 0.3, justifyContent: 'flex-end' }}>
              <Text style={[Texts.title, Texts.alignLeft, Texts.textFontWeightBold, Texts.textColorSecond]}>
                {cardAppliedAmountFormatted}
              </Text>
            </View>
          </View>
          : <View />
        }
        {this.renderRedirectButton(props)}
      </>
    )
  }

  renderItem(item, index) {
    const { appliedCards } = this.props

    const isDinoBP = WalletManager.getCardTypeIsDinoBP(item);
    const isDiscount = WalletManager.getCardTypeIsDiscount(item);

    const cardBalanceAmount = WalletManager.getCardAmount(item);
    const cardId = WalletManager.getCardTypeId(item);
    const cardName = WalletManager.getCardTypeName(item);
    const cardNumber = WalletManager.getCardNumber(item);
    const hasRestrict = WalletManager.getHasRestrict(item);
    const imageUrl = WalletManager.getCardTypeImage(item);

    const cardAppliedAmount = WalletManager.getCardAppliedAmount(cardNumber, appliedCards)
    const cardAppliedAmountFormatted = WalletManager.getCardAppliedAmount(cardNumber, appliedCards, 'formatted')

    const cardProps = {
      cardAppliedAmount,
      cardAppliedAmountFormatted,
      cardBalanceAmount,
      cardId,
      cardName,
      cardNumber,
      hasRestrict,
      isDinoBP,
      isDiscount
    }

    return (
      <View key={index}>

        <ImageCard imageUrl={imageUrl} index={index} style={styles.card } />

        <View style={{flexDirection: 'row', alignItems:'center', marginBottom: 20 }}>
          <Text style={[Texts.title,Texts.textColorBlack, {marginHorizontal: Style.PADDING, marginBottom: 0, fontWeight: '700', }]}>{this._encodeCardNumber(cardNumber)}</Text>
          {this.renderRestrictionsButton(cardNumber)}
        </View>

        {isDinoBP ? this.renderDinoBP(cardProps) : <View />}

        {isDiscount && !isDinoBP ? this.renderDiscountCard(cardProps) : <View />}

        {!isDiscount && !isDinoBP ? this.renderAmountCard(cardProps) : <View />}
      </View>
    )
  };

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} color={Color.primary} />
      </View>
    )
  }

  renderRedirectButton(props) {
    const { cardAppliedAmount, cardAppliedAmountFormatted, cardBalanceAmount, cardId, cardName, cardNumber, hasRestrict, isDiscount } = props

    let buttonText = cardAppliedAmountFormatted ? strings('button.modifyAppliedBalance') : strings('button.applyCardAmount')

    if (isDiscount) {
      buttonText = cardAppliedAmountFormatted ? strings('button.removeDiscountCard') : strings('button.applyCardDiscount')
    }

    return (
      <Button
        title={buttonText}
        containerViewStyle={[Buttons.containerButtonAllWidth, styles.containerButton]}
        buttonStyle={Buttons.buttonWhitePrimaryBorder}
        textStyle={[Buttons.buttonText, Texts.textColorPrimary, { fontWeight: 'bold' }]}
        color={Color.white}
        onPress={() => this._redirectToApplyCardAmountForm(props)}
      />
    )
  }

  renderRestrictionsButton(cardNumber) {
    const { cardsWithRestrictions } = this.props
    const cardProductRestrictions = WalletManager.getCardProductRestrictions(cardsWithRestrictions, cardNumber);

    return (
      <>
        {
          cardProductRestrictions ?
            <TouchableOpacity style={{ flex:1, alignItems: 'flex-end', marginRight: Style.PADDING}} onPress={() => { this._handleViewChange(Routing.myAccountWalletItemRestrictions, cardProductRestrictions) }}>
              <Text style={[Texts.textNormal, Texts.textColorSecond, Texts.textFontWeightBold, {textDecorationLine: 'underline'}]} >
                {strings('wallet.seeRestrictions')}
              </Text>
            </TouchableOpacity>
            : <View />
        }
      </>
    )
  }

  /** PRIVATE METHODS **/

  _apiGetWalletCards = (then) => {
    this.props.apiGetWalletCards().then(response => {
      if (then && !this._hasUnmounted) {
        const { userCards } = this.props
        this.setState({ userCards })
      }
    });
  };

  _handleViewChange(route, cardProductRestrictions) {
    this.props.setWalletState({ prop: 'restrictedProductsData', value: cardProductRestrictions })
    Routing.route(route)
  }

  _redirectToApplyCardAmountForm = (props) => {
    Routing.route(Routing.myAccountWalletAssignCardForm, { cardProps: props });
  };

  _redirectToDinoBP = (route, props) => {
    Routing.route(route, props);
  };

  _renderEmptyList = () => {
    return (
        <NoData
          textStyle={ [Texts.textNormal, Texts.alignCenter] }
        >
          {strings('wallet.dontHaveWallet')}
        </NoData>
    );
  };

  _encodeCardNumber = (cardNumber) => {
    const { isDinoBP } = this.props;
    const numberArr = []

    if (isDinoBP) {
      for (let index = 0; index < cardNumber.length; index++) {
        if (index > (cardNumber.length - 1) - 4) {
          numberArr.push(cardNumber[index]);
        }
        else {
          if (index !== 0 && (index + 1) % 4 === 0) {
            numberArr.push('* ');
          } else {
            numberArr.push('*');
          }
        }
      }
    } else {

      for (let index = -3; index < 16; index++) {
        // if (numberArr.length !== 0 && numberArr.length % 4 === 0) {
        //   numberArr.push('   ' + (cardNumber[index] ? cardNumber[index] : 'X'));
        // }
        if (index >= cardNumber.length - 4) {
          numberArr.push(cardNumber[index]);
        }
        else {
          if (index % 4 === 0) {
            numberArr.push('* ');
          } else {
            numberArr.push('*');
          }
        }
      }
    }
    return numberArr
  }
}

/** STYLES **/
const heightBanner = Platform.OS === 'ios' ? Style.DEVICE_HEIGHT / 3.5 : Style.DEVICE_HEIGHT / 3.7;
const widthBanner = Platform.OS === 'ios' ? Style.DEVICE_WIDTH : Style.DEVICE_WIDTH;

const styles = StyleSheet.create({
  card: {
    width: widthBanner,
    height: heightBanner,
    marginTop: 0,
    paddingHorizontal: Style.PADDING,
    marginBottom: Style.PADDING_LESS5,
    alignSelf: 'center'
  },
  container: {
    flex: 1,
    marginTop: 0,
  },
  containerAmount: {
    flex: 1,
    marginTop: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Style.PADDING,
  },
  containerButton: {
    paddingHorizontal: Style.PADDING,
    paddingBottom: Style.PADDING3,
    // marginTop: Style.PADDING_LESS5
  },
  containerDivider: {
    marginBottom: Style.PADDING3,
    marginHorizontal: Style.PADDING,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  header: {
    padding: Style.PADDING,
  },
  restrictionsButton: {
    padding: Style.PADDING_LESS5,
  },
  textTitle: {
    color: Color.second,
  },
});


const mapStateToProps = ({ CartReducer, WalletReducer }) => {
  const { appliedCards, cardsWithRestrictions, userCards } = WalletReducer;
  const { cart } = CartReducer;

  return {
    appliedCards, cardsWithRestrictions, userCards,
    cart
  };
};

const mapStateToPropsAction = {
  apiGetWalletCards,
  setWalletState,
};

export default connect(mapStateToProps, mapStateToPropsAction)(WalletAssignCardListContainer);
