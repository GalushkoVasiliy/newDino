import React, { Component, useEffect, useState } from 'react';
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
import { useNavigation } from "@react-navigation/native";
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

const NavBarMain = (props) => {
  const navigation = useNavigation();
  const [assets, setAssets] = useState(getAsset());

  const getAssets = async () => {
    try {
      const assets = await getAsset();
      setAssets(assets);
      console.log('NavBar assets loaded successfully:', Object.keys(assets));
    } catch (error) {
      console.error('Error loading NavBar assets:', error);
    }
  }

  useEffect(() => {
    getAssets();
  }, [])

  renderHeaderButtons = () => { 
    return(
      <View style={styles.containerHeader}>
        <View style={{flexDirection: 'row', flex: 1}}>
          {props.canGoBack ? renderHeaderIcon('arrow-left', navigation.goBack) : null}
          { 
            props.title === undefined ? renderHeaderLogo() : (
              <View style={{ flex: 1, justifyContent: 'center', paddingHorizontal: 20 }}>
                <Text style={{ fontSize: 20, fontWeight: '600'}}>{props.title}</Text>
              </View>
            )
          }
        </View>
        <View style={{flexDirection: 'row', alignItems: 'center'}}>
          <View style={{width: 40}}>
            { renderHeaderIcon('magnifier', _onPressSearch, true) }
          </View>
          <View style={{width: 40}}>
            { renderHeaderIcon('list', _onPressList, true) }
          </View>
          <View style={{width: 40, alignItems: 'flex-end'}}>
            { renderHeaderCart() }
          </View>
        </View>
      </View>
    )
  };

  renderHeaderCart = () => {
    return(
      <CartNavBar
        onPress={_onPressCart}
      />
    );
  };

  renderHeaderIcon = (icon, callback, changeColor) => {
    const { blackFridayStore, sopladeraPostcode, postalCode } = props

    let color = Color.second

    if (sopladeraPostcode === postalCode && changeColor){
      color = Color.primaryOrange
    }

    if (blackFridayStore){
      color = Color.black
    }

    console.log(icon, 'icon ===================1')

    return(
      <TouchableOpacity
        style={styles.icon}
        onPress={callback}
      >
        <SimpleLineIcons name={icon} size={24} color={color} />
        {/* <Image
          style={[styles.image, {tintColor: color}]}
          source={icon}
          resizeMode={'center'}
        /> */}
      {/*<Text style={styles.imageText}>{text}</Text>*/}
      </TouchableOpacity>
    );
  };

  renderHeaderLogo = () => {
    const { blackFridayStore, sopladeraPostcode, postalCode } = props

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
          // Debug logging
          console.log('=== renderHeaderLogo onPress DEBUG ===');
          console.log('Routing.home:', Routing.home);
          console.log('Routing.HOME:', Routing.HOME);
          
          props.setHomeDataState({prop: 'loadApiHomes', value: false});
          // Use navigate instead of replace for tab navigation
          navigation.navigate('MainTabs', { screen: 'Home' });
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
      <Menu onSelect={ (value) => _onSelect(value) }>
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
    navigation.pop();
  };


  /** PRIVATE METHODS **/
  _onPressCart = () => {
    navigation.navigate('Cart');
  };

  _onPressDrawer = () => {
    // Drawer functionality is not implemented in React Navigation
    // For now, we'll just log a warning
    console.warn('Drawer functionality not implemented in React Navigation');
  };

  _onPressList = () => {
    const { accessToken } = props;

    if (!accessToken) {
      return _onPressLogin();
    }

    navigation.navigate('ListsGroup');
  };

  _onPressLogin = () => {
    navigation.navigate('Login', { hideNavBar: true });
  };

  _onPressMyAccount = () => {
    navigation.navigate('MyAccount');
  };

  _onPressSearch = () => {
    // Debug logging
    console.log('=== _onPressSearch DEBUG ===');
    console.log('Routing.search:', Routing.search);
    console.log('Routing.SEARCH:', Routing.SEARCH);
    console.log('Navigation object:', navigation);
    console.log('Navigation state:', navigation.getState());
    
    // Navigate directly to Search screen - use the exact name from AppNavigator
    navigation.navigate('Search', { 
      previousScene: 'menuCategories', 
      title: strings('title.search') || 'Search' 
    });
  };

  _onSelect = (value) => {
    switch (value) {
      case 1: // PostalCode
        navigation.navigate(
          'PostalCode',
          {
            onPressLogin: _onPressLogin,
            onSelectDeliveryZoneEnd: _onSelectDeliveryZoneEnd,
            showLoginButton: false
          }
        );
        break;

      case 2: // Schedule
        navigation.navigate('ScheduleReservation');
        break;

      case 3: // Shops
        navigation.navigate('Shop');
        break;

      case 4: // Options
        navigation.navigate('Options');
        break;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      { renderHeaderButtons() }
    </SafeAreaView>
  );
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
    justifyContent: 'space-between',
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


