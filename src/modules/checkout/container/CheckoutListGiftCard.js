import React, {Component} from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View, Alert} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';


// Resources
import {getAsset} from "../../../resources/assets/assets";
import {strings} from "../../../resources/locales/i18n";
import {Texts} from "../../../resources/styles/Texts";
import {Style} from "../../../resources/styles/Style";
import Color from "../../../resources/values/Color";
import {NoData} from "../../../components";

import {
  apiGetGiftCards,
  getItemBalance,
  getItemCardNumberFourLastNumbers, setStateGiftCard
} from "../../myAccount/giftCard/GiftCardActions";
import ModalGiftCardSelectPrice from "../components/ModalGiftCardSelectPrice";
import {apiPostCardShipping} from "../CheckoutAction";
import Routing from "../../../Routing";

class CheckoutListGiftCard extends Component {

  constructor(props) {
    super(props);

    this.state = {
      assets: getAsset(),
      visible: false,
      itemSelect: null
    }
  }

  componentDidMount() {
    this.props.apiGetGiftCards();
  };

  render() {
    return (
      <View style={styles.container}>
        <ModalGiftCardSelectPrice
          visible={this.state.visible}
          onPressButton={(price) => this._onPressButton(price)}
          onPressClose={() => this._onPressCLoseModal()}
        />
        {this.renderFlatList()}
        {/*{this.renderButton()}*/}
      </View>
    )
  }

  renderFlatList() {
    const { dataGiftCards, isLoading } = this.props;
    return (
      <View>
      <View style={styles.containerLine}>
      </View>
      <FlatList
        data={dataGiftCards}
        refreshing={isLoading}
        onRefresh={this._onFlatListRefresh}
        keyExtractor={ (item, index) => index.toString() }
        renderItem={ ({ item }) => this._renderItem(item) }
        ListEmptyComponent={!isLoading && this._renderEmptyList}
      />
      </View>
    )
  }

  _onPressButton = (price) => {
    if (price) {
      let selectPrice = this.state.itemSelect.balance;
      let newSelectPrice = selectPrice.replace(/[€]/g, "");
      let parsePrice = parseInt(newSelectPrice);
      let parsePriceUser = parseFloat(price);

      let newTotalPrice = this.props.totalPrice.replace(/[€]/g, "");
      let parseTotalPrice = parseFloat(newTotalPrice.replace(".",""));

      if (parsePriceUser < parsePrice && parsePriceUser < parseTotalPrice) {
        this.setState({visible: false});
        this.props.apiPostCardShipping(parsePriceUser, this.state.itemSelect.card_number, this._complete);
      } else {
        Alert.alert('', strings('checkoutListGiftCard.messageLower'));
      }
    }else {
      Alert.alert('', strings('checkoutListGiftCard.messageEmpty'));
    }
  };

  _complete = () => {
    Routing.pop();
  };

  _onFlatListRefresh = () => {
    this.props.apiGetGiftCards();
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


  _onPressItem = (item) => {
    this.setState({visible: true, itemSelect: item});
  };

  _onPressCLoseModal = () => {
    this.setState({visible: false});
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
    flex: 0.4,
    alignItems: 'flex-end',
    padding: Style.PADDING_LESS5
  },
  containerItemCard: {
    flex: 0.5,
    padding: Style.PADDING
  },
  image: {
    width: 10,
    height: 10,
    tintColor: Color.black
  },
  containerLine: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey
  }
});

const mapStateToProps = ({ GiftCardReducer }) => {
  const { dataGiftCards, isLoading } = GiftCardReducer;
  return { dataGiftCards, isLoading };
};

const mapStateToPropsAction = {
  apiGetGiftCards,
  setStateGiftCard,
  apiPostCardShipping
};

export default connect(mapStateToProps, mapStateToPropsAction)(CheckoutListGiftCard);