import React, { Component } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiPostCartProductsRemoveAll,
  getCartItems,
  removeProducts,
} from 'modules/cart/CartActions';
import { openAddToLists } from 'modules/myAccount/lists/ListsActions';

// Components
import { FloatingCloseButton } from 'components';

// Managers
import { ListType } from '../myAccount/lists/managers/ListsTypes';
import DialogManager from 'utils/managers/DialogManager';

// Resources
import { strings } from 'resources/locales/i18n';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

class NavBarCart extends Component {

  render() {
    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          {this.renderButtonClose()}
          {this.renderEmptySpace()}
          {this.renderButtons()}
        </View>
      </SafeAreaView>
    );
  }

  renderButtonClose() {
    const { blackFridayStore } = this.props;
    return (
      <View style={styles.containerClose}>
        <FloatingCloseButton
          containerStyle={{ position: 'relative' }}
          imageStyle={{
            tintColor: blackFridayStore
              ? Color.orangeBlackFriday
              : Color.second,
          }}
        />
      </View>
    );
  }

  renderButtons() {
    const { blackFridayStore, cart, isLoading } = this.props;
    const cartItems = getCartItems(cart);

    // No items into cart
    if (!cartItems || cartItems.length === 0) {
      return null;
    }

    return (
      <View style={styles.containerButtons}>
        {/* Add to lists */}
        <TouchableOpacity
          style={[Buttons.buttonTransparent, styles.containerButton]}
          onPress={() => this._onPressAddToList()}>
          {/* <Image
            style={[
              styles.icon,
              { tintColor: blackFridayStore ? Color.black : Color.second },
            ]}
            source={this.state.assets['options-vertical']}
            resizeMode={'contain'}
          /> */}
          <SimpleLineIcons name="options-vertical" size={24} color={blackFridayStore ? Color.black : Color.second} />
          <Text style={[Texts.textNormal, Texts.textColorGray]}>
            {strings('button.addToLists')}
          </Text>
        </TouchableOpacity>
        {/* Clear cart */}
        <TouchableOpacity
          style={[Buttons.buttonTransparent, styles.containerButton]}
          onPress={!isLoading ? () => this._onPressClearCart() : null}>
          {/* <Image
            style={[
              styles.icon,
              { tintColor: blackFridayStore ? Color.black : Color.second },
            ]}
            source={this.state.assets.trash}
            resizeMode={'contain'}
          /> */} 
          <SimpleLineIcons name="trash" size={24} color={blackFridayStore ? Color.black : Color.second} />
          <Text style={[Texts.textNormal, Texts.textColorGray]}>
            {strings('button.clearCart')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderEmptySpace() {
    return <View style={styles.containerEmpty} />;
  }

  /** PRIVATE METHODS **/
  _onPressAddToList = () => {
    this.props.openAddToLists(ListType.LISTS_CART);
  };

  _onPressClearCart = () => {
    const { cart } = this.props;
    const cartItems = getCartItems(cart);

    DialogManager.singleAlertTwoButtons(
      strings('cart.titleEmptyCart'),
      strings('cart.messageEmptyCart'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        this.props.apiPostCartProductsRemoveAll();
      },
    );
  };
}

const height = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    height: height,
    flexDirection: 'row',
  },
  containerButton: {
    flex: 0.5,
    height: height,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerButtons: {
    flex: 0.7,
    flexDirection: 'row',
    paddingLeft: Style.PADDING_LESS4,
    paddingRight: Style.PADDING_LESS4,
  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerEmpty: {
    flex: 0.15,
  },
  containerSafeArea: {
    backgroundColor: Color.white,
  },
  icon: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.second,
    marginRight: Style.PADDING_LESS4,
  },
  imageClose: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  },
});

const mapStateToProps = ({ AppReducer, CartReducer }) => {
  const { blackFridayStore } = AppReducer;
  const { cart, isLoading } = CartReducer;
  return { blackFridayStore, cart, isLoading };
};

const mapStateToPropsAction = {
  apiPostCartProductsRemoveAll,
  openAddToLists,
};

export default connect(mapStateToProps, mapStateToPropsAction)(NavBarCart);
