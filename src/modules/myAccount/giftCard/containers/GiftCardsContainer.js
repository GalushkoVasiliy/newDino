import React, {Component} from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {apiGetGiftCards, getItemBalance, getItemCardNumberFourLastNumbers, setStateGiftCard} from '../GiftCardActions';

// Components
import {NoData} from 'components';

// Resources
import {getAsset} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class GiftCardsContainer extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    return (
      <View style={styles.container}>
        {this.renderFlatList()}
        {this.renderButton()}
      </View>
    )
  }

  renderButton() {
    return (
      <Button
        title={strings('button.addGiftCard')}
        containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
        buttonStyle={Buttons.buttonPrimary}
        textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
        color={Color.white}
        onPress={this._onPressCardAdd}
      />
    )
  }

  renderFlatList() {
    const { dataGiftCards, isLoading } = this.props;
    return (
      <FlatList
        data={dataGiftCards}
        refreshing={isLoading}
        onRefresh={this._onFlatListRefresh}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item }) => this._renderItem(item) }
        ListEmptyComponent={!isLoading && this._renderEmptyList}
      />
    )
  }

  /** PRIVATE METHODS **/
  _apiGetGiftCards = () => {
    this.props.apiGetGiftCards();
  };

  _onFlatListRefresh = () => {
    this._apiGetGiftCards();
  };

  _onPressCardAdd = () =>{
    Routing.route(Routing.myAccountGiftCardAdd);
  };

  _onPressItem = (item) => {
    this._setGiftCardState('giftCardSelected', item);
    Routing.route(Routing.myAccountGiftCardDetail)
  };

  _renderEmptyList = () => {
    return (
      <NoData textStyle={ [Texts.textNormal, Texts.alignCenter] }>
        {strings('giftCard.emptyList')}
      </NoData>
    )
  };

  _renderItem = (item) => {
    const balance    = getItemBalance(item);
    const cardNumber = getItemCardNumberFourLastNumbers(item);

    return (
      <TouchableOpacity
        style={styles.containerItem}
        onPress={() => this._onPressItem(item)}
      >
        <View style={styles.containerItemCard}>
          <Text style={ [Texts.textNormal, Texts.textColorBlack] }>{cardNumber}</Text>
        </View>
        <View style={styles.containerItemBalance}>
          <Text style={ [Texts.textNormal, Texts.textColorBlack] }>{balance}</Text>
        </View>
        <View style={styles.containerItemArrow}>
          <Image
            style={styles.image}
            source={this.state.assets['arrow-right']}
            resizeMode={ 'contain' }
          />
        </View>
      </TouchableOpacity>
    )
  };

  _setGiftCardState = (prop, value) => {
    this.props.setStateGiftCard({ prop, value });
  };
}

const itemHeight = 70;
const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerButton: {
    padding: Style.PADDING
  },
  containerItem: {
    flex: 1,
    height: itemHeight,
    alignItems: 'center',
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: Color.lightGrey
  },
  containerItemArrow: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerItemBalance: {
    flex: 0.3,
    alignItems: 'flex-end',
    padding: Style.PADDING_LESS5
  },
  containerItemCard: {
    flex: 0.6,
    padding: Style.PADDING
  },
  image: {
    width: 10,
    height: 10,
    tintColor: Color.black
  }
});

const mapStateToProps = ({ GiftCardReducer }) => {
  const { dataGiftCards, isLoading } = GiftCardReducer;
  return { dataGiftCards, isLoading };
};

const mapStateToPropsAction = {
  apiGetGiftCards,
  setStateGiftCard
};

export default connect(mapStateToProps, mapStateToPropsAction)(GiftCardsContainer);