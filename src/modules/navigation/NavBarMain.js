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
import { Menu, MenuOption, MenuTrigger, MenuOptions } from 'react-native-popup-menu';


// Components
import CartNavBar from '../cart/components/CartNavBar';

// Resources
import {getAsset, localAssets} from '@assets/assets';
import {strings} from '../../resources/locales/i18n';
import {Style} from '../../resources/styles';
import Color from '../../resources/values/Color';
import Routing from '../../Routing';
import {setHomeDataState} from '../home/HomeActions';
import Analytics from '../../services/analytics/Analytics';


class NavBarMain extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    return (
      <SafeAreaView style={styles.container}>
        { this.renderHeaderButtons() }
      </SafeAreaView>
    );
  }

  renderHeaderButtons = () => {
    const magnifierIcon = this.state.assets.magnifier;
    const menuIcon      = this.state.assets.menu;
    const listIcon      = this.state.assets.list;
    const userIcon      = this.state.assets.user;

    return(
      <View style={styles.containerHeader}>
        { this.renderHeaderLogo() }
        <View style={{ flex: 0.30}}/>
        { this.renderHeaderIcon(magnifierIcon, this._onPressSearch, true) }
        { this.renderHeaderIcon(listIcon, this._onPressList, true) }
        { this.renderHeaderCart() }
      </View>
    )
  };

  renderHeaderCart = () => {
    return(
        <CartNavBar
          onPress={this._onPressCart}
        />
    );
  };

  renderHeaderIcon = (icon, callback, changeColor) => {
    const { blackFridayStore, sopladeraPostcode, postalCode } = this.props

    let color = Color.second

    if (sopladeraPostcode === postalCode && changeColor){
      color = Color.primaryOrange
    }

    if (blackFridayStore){
      color = Color.black
    }

    return(
      <TouchableOpacity
        style={styles.icon}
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

  renderHeaderLogo = () => {
    const { blackFridayStore, sopladeraPostcode, postalCode } = this.props

    let image = localAssets.imgLogo

    if(sopladeraPostcode === postalCode){
      image = localAssets.imgLogoSopladera
    }

    if(blackFridayStore){
      image = localAssets.imgLogoBlackFriday
    }

    return(
      <TouchableOpacity
        style={styles.containerLogo}
        onPress={ () => {
          this.props.setHomeDataState({prop: 'loadApiHomes', value: false});
          Routing.route(Routing.home, {type: 'replace'});
        }}
      >
        <Image
          style={ sopladeraPostcode === postalCode || blackFridayStore ? styles.imageLogoSopladera : styles.imageLogo}
          source={ image }
          resizeMode={'contain'}
        />
      </TouchableOpacity>
    )
  };

  renderHeaderNavRight = (icon) => {
    return(
      <Menu onSelect={ (value) => this._onSelect(value) }>
        <MenuTrigger customStyles={triggerStyle}>
          <Image
            style={styles.image}
            source={icon}
            resizeMode={'center'}
          />
        </MenuTrigger>
        <MenuOptions optionsContainerStyle={ styles.containerMenuOptions }>
          <MenuOption value={1}>
            <Text style={ styles.textMenuOptions } >{ strings('placeholder.postalCode') }</Text>
          </MenuOption>
          <MenuOption value={2}>
            <Text style={ styles.textMenuOptions } >{ strings('button.bookNewSchedule') }</Text>
          </MenuOption>
          <MenuOption value={3}>
            <Text style={ styles.textMenuOptions } >{ strings('title.ourShops') }</Text>
          </MenuOption>
          <MenuOption value={4}>
            <Text style={ styles.textMenuOptions } >{ strings('title.options') }</Text>
          </MenuOption>
        </MenuOptions>
      </Menu>
    )
  };

  /** CALLBACKS **/
  _onSelectDeliveryZoneEnd = () => {
    Routing.pop();
  };


  /** PRIVATE METHODS **/
  _onPressCart = () => {
    Routing.route(Routing.cart);
  };

  _onPressDrawer = () => {

    if(Routing.currentScene() === "DrawerOpen"){
      // PROBLEMA CON LA NAVEGACION AL ENTRAR Y SALIR DE SOPLADERA, DESDE EL MENU LATERAL.
      Routing.drawerClose();
      return setTimeout(() => {Routing.drawerOpen()}, 1)
    }
    Routing.drawerOpen();
  };

  _onPressList = () => {
    const { accessToken } = this.props;

    if (!accessToken) {
      return this._onPressLogin();
    }

    Routing.route(Routing.listsGroup);
  };

  _onPressLogin = () => {
    Routing.route(Routing.authScene, { hideNavBar: true });
  };

  _onPressMyAccount = () => {
    // Routing.route(Routing.myAccountGroup);
    Routing.route(Routing.myAccount, { type: 'replace' });
  };

  _onPressSearch = () => {
    const previousScene = Routing.search;

    Routing.route(Routing.navigationGroup)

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

  _onSelect = (value) => {
    switch (value) {
      case 1: // PostalCode
        Routing.route(
          Routing.postalCode,
          {
            onPressLogin: this._onPressLogin,
            onSelectDeliveryZoneEnd: this._onSelectDeliveryZoneEnd,
            showLoginButton: false
          }
        );
        break;

      case 2: // Schedule
        Routing.route(Routing.scheduleReservation);
        break;

      case 3: // Shops
        Routing.route(Routing.shop);
        break;

      case 4: // Options
        Routing.route(Routing.options);
        break;
    }
  };
}

const size         = Style.NAV_BAR_HEIGHT;
const iconSize     = Style.ICON_SIZE;
const triggerStyle = {
  triggerOuterWrapper: {
  },
  triggerWrapper: {
    width: size,
    height: size,
    justifyContent: 'center',
    alignItems: 'center'
  },
  triggerTouchable: {
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Color.white
  },
  containerHeader: {
    flexDirection: 'row',
    height: size,
    // ...Platform.select({
    //   ios: {
    //     height: 54,
    //   },
    //   android: {
    //     height: 54,
    //   },
    //   windows: {
    //     height: 54,
    //   },
    // }),
    borderBottomWidth: 1,
    borderBottomColor: Color.lightGrey,
    right: 0,
    left: 0,
    marginTop: Style.PADDING_TOP_SAFE_AREA,
  },
  containerLogo: {
    flex: 0.60,
    justifyContent: 'flex-start',
    marginLeft: Style.PADDING2
  },
  containerMenu: {
    flex: 1,
    width: 200,
    height: 200,
    position: 'absolute',
    right: 0,
    backgroundColor: 'blue'
  },
  containerMenuOptions: {
    flex: 1,
    marginTop: 54,
    right: 10,
    borderWidth: 0.5,
    borderColor: 'gray'
  },
  icon: {
    //flex: 0.15,
    width: 35,
    height: size,
    justifyContent: 'center',
    alignItems: 'center'
  },
  image: {
    width: '100%',
    height: '100%',
    tintColor: Color.second
  },
  imageLogo: {
    marginTop: 2,
    width: '100%',
    height: '100%'
  },
  imageLogoSopladera: {
    width: '95%',
    height: '95%'
  },
  imageLogoDinoDelivery: {
    marginTop: 2,
    width: '90%',
    height: '90%'
  },
  imageText: {
    flex: 0.30,
    width: '100%',
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE_SMALLER,
    textAlign: 'center'
  },
  textMenuOptions: {
    color: Color.black,
    fontSize: Style.FONT_SIZE,
    padding: Style.PADDING_LESS4
  }
});

const mapStateToProps = ({ AppReducer, UserReducer }) => {
  const { blackFridayStore, sopladeraPostcode } = AppReducer;
  const { accessToken, postalCode } = UserReducer;
  return { blackFridayStore, sopladeraPostcode, accessToken, postalCode };
};

const mapStateToPropsAction = {
  setHomeDataState
};

export default connect(mapStateToProps, mapStateToPropsAction)(NavBarMain);
