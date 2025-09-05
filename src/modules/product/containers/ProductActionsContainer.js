import React, { Component } from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { connect } from 'react-redux';
import { Button } from '@rneui/themed';


// Actions
import { addToCart } from 'modules/cart/CartActions';
import { openAddToLists } from 'modules/myAccount/lists/ListsActions';

// Managers
import { ListType } from '../../myAccount/lists/managers/ListsTypes';

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from '../../../Routing';

class ProductActionsContainer extends Component {
  state = {
    assets: getAsset(),
  };

  render() {
    const { blackFridayStore, isLoading, buttonActionText } = this.props;

    return (
      <View style={styles.container}>
        <View style={Forms.width12}>
          <Button
            title={!isLoading ? buttonActionText : ''}
            containerViewStyle={Buttons.containerButtonAllWidth}
            buttonStyle={
              blackFridayStore
                ? Buttons.buttonPrimaryBlackFriday
                : Buttons.buttonPrimary
            }
            titleStyle={[
              Buttons.buttonText,
              blackFridayStore ? Texts.textColorBlack : Texts.textColorWhite,
            ]}
            color={Color.white}
            loading={isLoading}
            loadingStyle={{
              textAlign: 'center',
              width: '100%',
            }}
            onPress={!isLoading ? this._onPressAddToCart : null}
          />
          <TouchableOpacity
            style={[
              Forms.width12,
              Buttons.buttonTransparent,
              styles.buttonAddToList,
            ]}
            onPress={this._onPressAddToList}>
            <Image
              style={
                blackFridayStore
                  ? styles.iconAddToListBlackFriday
                  : styles.iconAddToList
              }
              source={this.state.assets['options-vertical']}
              resizeMode={'contain'}
            />
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {strings('button.addToList')}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _onPressAddToCart = () => {
    const { lastScene } = this.props;

    let reCalculateCart = false; //si
    if (
      lastScene &&
      (lastScene === Routing.productsLists ||
        lastScene === '_' + Routing.home ||
        lastScene === Routing.scan ||
        lastScene === Routing.scanRecent ||
        lastScene === Routing.recipesDetails)
    ) {
      reCalculateCart = true;
    }

    this.props.addToCart(null, reCalculateCart);
  };

  _onPressAddToList = () => {
    const { data } = this.props;
    this.props.openAddToLists(ListType.LISTS_USER, data);
  };
}

const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  buttonAddToList: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
  },
  iconAddToList: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.second,
    marginRight: Style.PADDING_LESS4,
  },
  iconAddToListBlackFriday: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.orangeBlackFriday,
    marginRight: Style.PADDING_LESS4,
  },
});

const mapStateToProps = ({ AppReducer, CartReducer, ProductReducer }) => {
  const { blackFridayStore } = AppReducer;
  const { isLoading } = CartReducer;
  const { buttonActionText } = ProductReducer;
  return {
    blackFridayStore,
    isLoading,
    buttonActionText,
  };
};

const mapStateToPropsAction = {
  addToCart,
  openAddToLists,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(ProductActionsContainer);
