import React from 'react';
import {
  Image,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

// Navigation imports
import { NavigationService, NavigationHelpers } from '../../navigation/NavigationService';

// Resources
import {localAssets} from '@assets/assets';
import Routing from '../../Routing';
import {strings} from '../../resources/locales/i18n';
import Analytics from "../../services/analytics/Analytics";


export const onBackAndroid = () => {
  console.log('CurrentScene: ', 'TODO: Replace with useRoute hook or navigation state');
  const currentScene = 'TODO: Replace with useRoute hook or navigation state';

  //TODO Check first scene to show message for Close App

  // If "main screen" --> Exit
  if (typeof currentScene === 'string' && currentScene === Routing.home) {
    return false; // Return true to stay, or return false to exit the app.
  }

  // Go to previous view
  NavigationService.goBack();
  if (Routing.currentScene() === Routing.tabShop || Routing.currentScene() === Routing.shopHome) {
    //setTimeout(() => {Routing.refresh() }, 100);
  }

  return true;
};

export const onPressTabBar = (props) => async(dispatch, getState) => {
  const { navigation } = props;
  const { key } = navigation.state;
  const {accessToken, postalCode } = getState().UserReducer;
  const {id} = getState().UserExtraInfoReducer;

  // Tab for open drawer
  // if (key === Routing.tabProducts) {
  //   NavigationService.drawerOpen();
  //   return;
  // }

  Analytics.AnalyticsEventUserActivity(id, key)

  if (key === Routing.navigationGroup && !postalCode){
    return Routing.route(Routing.postalCode, {
      showLoginButton: false,
      onSelectDeliveryZoneEnd: () => {
        Routing.route(Routing.drawer, {type: 'reset'})
        Routing.route(Routing.menuCategories)
      },
    })
  }

  if ( !accessToken) {
    if (key === Routing.listsGroup) {
      return Routing.route(Routing.authScene, {'openList': true});
    }

    if (key === Routing.tabShop) {
      return Routing.route(Routing.authScene, {'openShopHome': true});
    }
  }


  // Pop to Home when there are another scenes on top
  if (key === Routing.tabHome && scene.focused) {
    // Routing.route(Routing.home, { loadCategories: false });
    Routing.popTo(Routing.home, {});
  }

  if (key === Routing.tabShop) {
    setTimeout(() => {
      Routing.popTo(Routing.shopHome, {});
    }, 100);

  }

  // Change of tab
  if (!navigation.isFocused()) {
    Routing.route(key);

    if (key === Routing.tabShop) {
      setTimeout(() => {
        Routing.refresh({})
      }, 100);
    }
  }
};

export const renderIconTab = (tab, focused) => {
  let icon = -1;

  switch (tab) {
    case Routing.tabHome:
      //icon = (focused) ? require('../../resources/assets/icons/ic_home.png') : require('../../resources/assets/icons/ic_home.png');
      break;
  }

  return (
    <Image
      style={styles.iconTab}
      source={icon}
      resizeMode={'contain'}
    />
  );
};

export const renderEmptyButton = () => {
  return(
    <View/>
  )
};

export const renderLeftButton = () => {
  return (
    <TouchableOpacity
      style={ styles.backButtonContainer }
      onPress={ () => NavigationService.goBack() }
    >
      <Image
        style={ styles.backButton }
        source={ localAssets.icBack }
        resizeMode={ 'center' }
      />
    </TouchableOpacity>
  );
};

export const renderRightButton = () => {
  return (
    <View/>
  );
};

const iconSize = 40;
const styles = StyleSheet.create({
  backButton: {
    tintColor: 'black',
    height: iconSize,
    width: iconSize
  },
  backButtonContainer: {
    justifyContent: 'center',
    alignSelf: 'center'
  },
  iconTab: {
    width: iconSize * 0.8,
    height: iconSize * 0.8,
    padding: 5
  },
});
