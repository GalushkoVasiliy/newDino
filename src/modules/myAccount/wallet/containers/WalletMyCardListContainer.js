import React, { Component } from 'react';
import { Button, Divider } from 'react-native-elements';
import {
  StyleSheet,
  Text,
  View,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import { clearDataDinoBP, setDinoBPState } from '../../dinoBP/DinoBPActions';
import {
  apiGetCardTransactions,
  apiGetOneTypeUserCards,
  apiGetUserCardTypes,
  apiGetWalletCardRestricts,
  apiPostWalletRemove,
  setWalletState,
} from '../WalletActions';
// Components
import { Loading, NoData } from 'components';
import { GreenCard } from '../components/GreenCard';

import Paginator from '../components/Paginator';

// Containers
// Resources
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { getAsset } from '../../../../resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import WalletManager from '../managers/WalletManager';
import Routing from '../../../../Routing';

class WalletMyCardListContainer extends Component {
  state = {
    assets: getAsset(),
    showPassword: false,
    index: 0,
    cardNumberShowing: '',
  };

  componentDidMount() {
    this.props.clearDataDinoBP();
    this._apiGetOneTypeUserCards();
    this._apiGetUserCardTypes();
  }

  componentWillUnmount() {
    this._setWalletState({ prop: 'cardsData', value: [] });
  }

  render() {
    const {
      cardsData,
      cardType,
      isLoadingGetOneTypeUserCards,
      isLoadingPostDelete,
    } = this.props;

    const widthScreen = Style.DEVICE_WIDTH;

    if (
      !cardType ||
      !cardsData ||
      cardsData.length === 0 ||
      isLoadingPostDelete
    ) {
      return <>{this.renderLoading()}</>;
    }

    return (
      <View style={{ flex: 1 }}>
        {/* Card */}
        <View style={{ flex: 0.45 }}>
          {isLoadingGetOneTypeUserCards ? (
            this.renderLoading()
          ) : (
            <Paginator
              data={cardsData}
              keyExtractor={this._keyExtractor}
              itemWidth={widthScreen}
              renderItem={({ item, index }) =>
                this.renderCardItem({ item, index })
              }
              setCurrentCardShowing={cardNumber =>
                this._setCurrentCardNumberState(cardNumber)
              }
              getCardTransactions={cardNumber =>
                this._apiGetCardTransactions(cardNumber)
              }
            />
          )}
          <Divider />
        </View>

        {this.renderTransaction()}
      </View>
    );
  }

  renderCardItem({ item }) {
    const { isLoadingPostDelete, isDinoBP } = this.props;
    const encodeCardNumber = this._encodeCardNumber(item.number);
    const balanceAmount = WalletManager.getCardAmount(item);
    const cardDescription = WalletManager.getCardDescription(item);
    const cardShowBalance = WalletManager.getCardShowBalance(item);
    const cardLength = isDinoBP ? 16 : 13;
    const qrFilename = WalletManager.getCardQrFilename(item);
    const greenCardDetail = {
      cardLength,
      cardDescription,
      encodeCardNumber,
      qrFilename,
    };

    return (
      <GreenCard
        balanceAmount={balanceAmount}
        cardLength={cardLength}
        cardName={cardDescription}
        cardNumber={item.number}
        encodeCardNumber={encodeCardNumber}
        id={item.number}
        style={styles.card}
        onPressCard={() => this._redirectToQrDetail(greenCardDetail)}
        onPressDelete={() => this._confirmDelete(item.number)}
        isLoadingPostDelete={isLoadingPostDelete}
        status={item.status_label}
        cardShowBalance={cardShowBalance}
      />
    );
  }

  renderListHeaderComponent() {
    const { cardsData } = this.props;
    const cardShow = cardsData.filter(
      card => card.number === this.state.cardNumberShowing,
    )[0];
    const cardName = WalletManager.getCardTypeName(cardShow);
    const hasRestrict = WalletManager.getHasRestrict(cardShow);

    return (
      <>
        {this.renderHasRestrict(hasRestrict)}
        <Text
          style={[
            Texts.title,
            Texts.alignLeft,
            Texts.textColorThird,
            styles.titleText,
          ]}>
          {strings('title.transactions')}
        </Text>
        <Text style={[Texts.titleBig, Texts.alignLeft, Texts.textColorPrimary]}>
          {strings('wallet.cardUp', { cardName: cardName })}
        </Text>
      </>
    );
  }

  renderHasRestrict(hasRestrict) {
    const { isLoadingGetCardRestricts } = this.props;

    if (hasRestrict) {
      if (isLoadingGetCardRestricts) {
        return (
          <View
            style={{
              padding: Style.PADDING_LESS5,
              backgroundColor: Color.lightBlue,
              borderRadius: 10,
              marginBottom: Style.PADDING,
            }}
            onPress={() => {
              this._apiGetWalletCardRestricts(this.state.cardNumberShowing);
            }}>
            <Text style={{ opacity: 0 }}>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorBlack,
                  Texts.alignCenter,
                ]}>
                {strings('wallet.walletRestrictions')}
              </Text>
              <Text
                style={[
                  Texts.textNormal,
                  Texts.textColorBlack,
                  Texts.alignCenter,
                ]}>
                {strings('wallet.walletRestrictionsSee')}
              </Text>
            </Text>
            <Loading
              visible={true}
              transparent={true}
              size={'small'}
              color={Color.black}
            />
          </View>
        );
      }

      return (
        <TouchableOpacity
          style={{
            padding: Style.PADDING_LESS5,
            backgroundColor: Color.lightBlue,
            borderRadius: 10,
            marginBottom: Style.PADDING,
          }}
          onPress={() => {
            this._apiGetWalletCardRestricts(this.state.cardNumberShowing);
          }}>
          <Text>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                Texts.alignCenter,
              ]}>
              {strings('wallet.walletRestrictions')}
            </Text>
            <Text
              style={[
                Texts.textNormal,
                Texts.textColorBlack,
                Texts.alignCenter,
                { textDecorationLine: 'underline' },
              ]}>
              {strings('wallet.walletRestrictionsSee')}
            </Text>
          </Text>
        </TouchableOpacity>
      );
    }

    return <View />;
  }

  renderTransaction() {
    const {
      isLoadingGetTransactions,
      isLoadingGetOneTypeUserCards,
      userCardTypes,
      cardType,
    } = this.props;

    const cartType = WalletManager.getCardTypesDataByCode(
      userCardTypes,
      cardType,
    );
    const showMovements = WalletManager.getShowMovements(cartType);

    if (!showMovements) {
      return <View />;
    }

    if (isLoadingGetOneTypeUserCards) {
      return <View style={{ flex: 0.55 }}>{this.renderLoading()}</View>;
    }

    return (
      <View style={{ flex: 0.55 }}>
        <FlatList
          data={this._getCurrentCardTransactions()}
          renderItem={({ item, index }) =>
            this.renderTransactionItem(item, index)
          }
          keyExtractor={item => item.id}
          ListHeaderComponent={cardDescription =>
            this.renderListHeaderComponent(cardDescription)
          }
          ListHeaderComponentStyle={styles.header}
          contentContainerStyle={styles.container}
          ItemSeparatorComponent={Divider}
          refreshing={isLoadingGetTransactions}
          onRefresh={() => this._onFlatListRefresh()}
          ListEmptyComponent={!isLoadingGetTransactions && this.renderEmptyList}
        />
      </View>
    );
  }

  renderTransactionItem(item, index) {
    const amount = WalletManager.getTransactionAmount(item);
    const concept = WalletManager.getTransactionConcept(item);
    const date = WalletManager.getTransactionDate(item);

    return (
      <View style={styles.transactionContainer}>
        <View style={{ flex: 0.7 }}>
          <Text
            style={[Texts.textNormal, Texts.alignLeft, Texts.textColorBlack]}>
            {concept}
          </Text>
          <Text
            style={[
              Texts.textSmall,
              Texts.alignLeft,
              Texts.textColorGrayDisabled,
            ]}>
            {date}
          </Text>
        </View>
        <TouchableOpacity
          style={{
            display: 'flex',
            flexDirection: 'row',
            flex: 0.3,
            justifyContent: 'flex-end',
          }}>
          <Text
            style={[
              Texts.title,
              Texts.alignLeft,
              Texts.textFontWeightBold,
              Texts.textColorBlack,
            ]}>
            {amount}
          </Text>
          {/* <Image source={localAssets.icArrowRightBlack} style={styles.icon} resizeMode='contain' /> */}
        </TouchableOpacity>
      </View>
    );
  }

  renderButton() {
    const { isLoading } = this.props;

    return (
      <Button
        title={!isLoading ? strings('button.addCard') : ''}
        containerViewStyle={[
          Buttons.containerButtonAllWidth,
          styles.containerButton,
        ]}
        buttonStyle={Buttons.buttonPrimary}
        textStyle={[Buttons.buttonText, Texts.textColorWhite]}
        color={Color.white}
        loading={isLoading}
        onPress={!isLoading ? this._onPressCardAdd : null}
      />
    );
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    );
  }

  renderEmptyList = () => {
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('dinoBP.emptyMovements')}
      </NoData>
    );
  };

  /** PRIVATE METHODS **/
  _apiGetCardTransactions(cardNumber, forceRefresh) {
    const { cardTransactions } = this.props;

    let loadCardTransactions = true;
    cardTransactions.forEach(card => {
      if (card.cardNumber === cardNumber) {
        loadCardTransactions = false;
      }
    });

    if (forceRefresh || loadCardTransactions) {
      const newCardTransactions = cardTransactions.filter(
        card => card.cardNumber !== cardNumber,
      );
      this._setWalletState({
        prop: 'cardTransactions',
        value: newCardTransactions,
      });
      this.props.apiGetCardTransactions(cardNumber);
    }
  }

  _apiGetOneTypeUserCards = async () => {
    await this.props.apiGetOneTypeUserCards();
    const { cardsData } = this.props;
    this.setState({ cardNumberShowing: cardsData[0].number });
    this._apiGetCardTransactions(cardsData[0].number, true);
  };

  _apiGetUserCardTypes = () => {
    this.props.apiGetUserCardTypes();
  };

  _apiGetWalletCardRestricts(cardNumber) {
    this.props.apiGetWalletCardRestricts(cardNumber);
  }

  _apiPostWalletRemove(cardNumber) {
    this.props.apiPostWalletRemove(this.props, cardNumber);
  }

  _confirmDelete(cardNumber) {
    Routing.route(Routing.lightBoxDeleteCardModal, {
      deleteCard: () => this._apiPostWalletRemove(cardNumber),
    });
  }

  _encodeCardNumber = cardNumber => {
    const { isDinoBP } = this.props;
    const numberArr = [];

    if (isDinoBP) {
      for (let index = 0; index < cardNumber.length; index++) {
        if (index > cardNumber.length - 1 - 4) {
          numberArr.push(cardNumber[index]);
        } else {
          if (index !== 0 && (index + 1) % 4 === 0) {
            numberArr.push('*     ');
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
        } else {
          if (index % 4 === 0) {
            numberArr.push('*     ');
          } else {
            numberArr.push('*');
          }
        }
      }
    }
    return numberArr;
  };

  _getCurrentCardTransactions() {
    const { cardTransactions } = this.props;
    if (cardTransactions) {
      return cardTransactions
        .filter(card => card.cardNumber === this.state.cardNumberShowing)
        .map(card => card.transactions)[0];
    }
  }

  _onFlatListRefresh() {
    this._apiGetCardTransactions(this.state.cardNumberShowing, true);
  }

  _redirectToQrDetail(greenCardDetail) {
    const { qrFilename } = greenCardDetail;
    if (qrFilename) {
      Routing.route(Routing.myAccountWalletCardQrDetail, greenCardDetail);
    }
  }

  _setCurrentCardNumberState(cardNumber) {
    this.setState({ cardNumberShowing: cardNumber });
  }

  _setWalletState({ prop, value }) {
    this.props.setWalletState({ prop, value });
  }
  _setDinoBPState(prop, value) {
    this.props.setDinoBPState({ prop, value });
  }
}

/** STYLES **/
const styles = StyleSheet.create({
  card: {
    marginHorizontal: Style.DEVICE_WIDTH * 0.05,
  },
  container: {
    padding: Style.PADDING,
  },
  icon: {
    width: 16,
    height: 16,
    marginVertical: Style.PADDING,
  },
  titleText: {
    marginBottom: 0,
  },
  transactionContainer: {
    flex: 1,
    marginTop: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: 80,
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

const mapStateToProps = ({ AppReducer, WalletReducer, DinoBPReducer }) => {
  const { planDinoBp } = AppReducer;
  const {
    cardNumber,
    cardsData,
    cardTransactions,
    cardType,
    isCardNumberFromScanning,
    isDinoBP,
    isLoadingGetCardRestricts,
    isLoadingGetOneTypeUserCards,
    isLoadingGetTransactions,
    isLoadingPostDelete,
    userCardTypes,
  } = WalletReducer;
  const { username, password, error, isLoadingDinoBP } = DinoBPReducer;

  return {
    planDinoBp,
    cardNumber,
    cardsData,
    cardTransactions,
    cardType,
    isCardNumberFromScanning,
    isDinoBP,
    isLoadingGetCardRestricts,
    isLoadingGetOneTypeUserCards,
    isLoadingGetTransactions,
    isLoadingPostDelete,
    userCardTypes,
    username,
    password,
    error,
    isLoadingDinoBP,
  };
};

const mapStateToPropsAction = {
  apiGetCardTransactions,
  apiGetOneTypeUserCards,
  apiGetUserCardTypes,
  apiGetWalletCardRestricts,
  apiPostWalletRemove,
  clearDataDinoBP,
  setWalletState,
  setDinoBPState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(WalletMyCardListContainer);
