import React, {Component} from 'react';
import {Image, StyleSheet, TouchableOpacity, View,} from 'react-native';


// Components
import CartNavBar from '../cart/components/CartNavBar';

// Resources
import {getAsset} from '@assets/assets';
import {Style} from '../../resources/styles';
import {strings} from '../../resources/locales/i18n';
import Routing from '../../Routing';
import Color from '../../resources/values/Color';
import {connect} from 'react-redux';

class NavBarRightIcons extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    const magnifierIcon = this.state.assets.magnifier;
    const listIcon = this.state.assets.list;
    return (
      <View style={styles.container}>
        { this.renderHeaderIcon(magnifierIcon, this._onPressSearch, true) }
        { this.renderHeaderIcon(listIcon, this._onPressList, true) }
        { this.renderHeaderCart() }
      </View>
    );
  }

  renderHeaderCart = () => {
    return(
      <CartNavBar
        onPress={this._onPressCart}
      />
    );
  };

  renderHeaderIcon = (icon, callback, changeColor) => {
    const { sopladeraPostcode, postalCode, blackFridayStore } = this.props
    let color = Color.second;

    if(sopladeraPostcode === postalCode && changeColor){
      color = Color.primaryOrange
    }

    if(blackFridayStore && changeColor){
      color = Color.black
    }

    return(
      <TouchableOpacity
        style={styles.containerIcon}
        onPress={callback}
      >
        <Image
          style={[styles.image, {tintColor: color}]}
          source={icon}
          resizeMode={'center'}
        />
        {/*<Text style={styles.imageText}>{text}</Text>*/}
      </TouchableOpacity>
    );
  };

  /** PRIVATE METHODS **/
  _onPressCart = () => {
    Routing.route(Routing.cart);
  };

  _onPressList = () => {
    Routing.route(Routing.listsGroup);
  };

  _onPressSearch = () => {
    const previousScene = Routing.search;

    if (Routing.currentScene() === Routing.productsLists){
      return Routing.refresh({previousScene: previousScene, title: strings('title.search')});
    }

    if (Routing.currentScene() === Routing.scan || Routing.currentScene() === Routing.scanRecent){
      return Routing.popTo(Routing.productsLists,{previousScene: previousScene, title: strings('title.search')});
    }

    if (Routing.productsLists in Actions.refs) {
      Routing.pop();
    }

    Routing.route(Routing.productsLists, {previousScene: previousScene, title: strings('title.search'),});
  };
}

const size = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
  },
  containerIcon: {
    flex: 0.15,
    width: 35,
    height: size,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
    tintColor: Color.second
  },
});


const mapStateToProps = ({ AppReducer, UserReducer }) => {
  const { sopladeraPostcode, blackFridayStore } = AppReducer;
  const { postalCode } = UserReducer;
  return { sopladeraPostcode, postalCode, blackFridayStore };
};

export default connect(mapStateToProps)(NavBarRightIcons);
