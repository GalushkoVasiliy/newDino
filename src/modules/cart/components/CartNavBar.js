import React, { Component } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity
} from 'react-native';
import { connect } from 'react-redux';
// Actions
import {getCartTotalItems} from 'modules/cart/CartActions';

// Resources
import {getAsset} from 'resources/assets/assets';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';


class CartNavBar extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    const { blackFridayStore, cart, onPress, sopladeraPostcode, postalCode } = this.props;
    const totalItems = getCartTotalItems(cart);

    let color = Color.second;

    if (sopladeraPostcode === postalCode){
      color = Color.primaryOrange;
    }

    if (blackFridayStore){
      color = Color.black;
    }


    return (
      <TouchableOpacity
        style={styles.containerIcon}
        onPress={onPress}
      >
        <Image
          style={[styles.image, {tintColor: color}]}
          source={this.state.assets.basket}
          resizeMode={'contain'}
        />
        { renderBadge(totalItems, this.props) }
      </TouchableOpacity>
    );
  }
}

const renderBadge = (totalItems, props) => {
  const { blackFridayStore, sopladeraPostcode, postalCode } = props;
  const textBadge  = totalItems >= 100 ? '+99' : totalItems;

  // No items into cart
  if (!textBadge || textBadge < 1) {
    return ( <View style={styles.containerEmpty} /> );
  }

  let color = Color.primary;

  if (sopladeraPostcode === postalCode){
    color = Color.primaryOrange;
  }

  if (blackFridayStore){
    color = Color.black;
  }

  return (
    <View style={[
      styles.containerBadge,
      {backgroundColor: color}]}
    >
      <Text style={styles.textBadge}>
        {textBadge}
      </Text>
    </View>
  )
};

const size     = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  containerBadge: {
    height: size/2.8,
    width: size/2.8,
    bottom: size/7,
    right: size/6,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: size,
  },
  containerEmpty: {
    width: size/5,
    backgroundColor:'red',

    alignItems: 'center',
    justifyContent: 'center',
  },
  containerIcon: {
    flex: 0.15,
    height: size,
    width: size,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row'
  },
  image: {
    width: iconSize,
    height: iconSize,
    //tintColor: Color.second
  },
  imageText: {
    flex: 0.30,
    width: '100%',
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE_SMALLER,
    textAlign: 'center'
  },
  textBadge: {
    color: Color.white,
    fontSize: 10
  }
});

const mapStateToProps = ({ AppReducer, CartReducer, UserReducer }) => {
  const { cart } = CartReducer;
  const { sopladeraPostcode, blackFridayStore } = AppReducer;
  const { postalCode } = UserReducer;
  return { cart, sopladeraPostcode, blackFridayStore, postalCode };
};

export default connect(mapStateToProps, null)(CartNavBar);
