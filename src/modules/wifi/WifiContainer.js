import React, {Component} from 'react';
import {Clipboard, SafeAreaView, StyleSheet, Text, View, Image, Platform, TouchableOpacity} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {setUserExtraInfoWifi} from 'services/userExtraInfo/UserExtraInfoActions';
import * as ShopActions from 'modules/shopHome/ShopHomeActions';
import * as WifiActions from './WifiActions';

// Components
import {Loading} from 'components';
import ShopHomeTop from '../shopHome/components/ShopHomeTop';

// Resources
import {localAssets} from '../../resources/assets/assets';
import {Buttons, Style, Texts} from 'resources/styles';
import {strings} from 'resources/locales/i18n';
import Color from 'resources/values/Color';
import Routing from '../../Routing';

// Types
import {LightBoxRGPD} from 'modules/lightBox/LightBoxTypes';
import {WifiState} from './WifiTypes';

// Utils
import DialogManager from 'utils/managers/DialogManager';
import {apiGetWifiUrl, wifiGetCurrentWifiSSID} from './WifiActions';

// Variables
const INTERVAL = 10000;

class WifiContainer extends Component {

  internal = {
    isButtonPressed: false,
    isAlertActive: false
  };

  state = {
    available: true,
    wifiState: WifiState.LOADING
  };

  componentDidMount() {
    this._checkExtraInfoWifi();
  }

  componentWillUnmount() {
    this._intervalEnd();
  }

  render()  {
    const { wifiState } = this.state;
    const isLoading = wifiState === WifiState.LOADING;

    if (isLoading) {
      return this.renderLoading();
    }

    return (
      <SafeAreaView style={styles.container}>
        {this.renderShop()}
        <View style={{flex: 0.9}}>
        {this.renderLogo()}
        {this.renderDescription()}
        {this.renderContent()}
        </View>
      </SafeAreaView>
    );
  }

  renderButton() {
    const { wifiState } = this.state;
    const { wifi } = this.props;
    const isLoading   = wifiState === WifiState.LOADING;
    const buttonStyle = [Buttons.buttonPrimary, {backgroundColor: Color.third}];
    const textStyle   = Texts.textColorWhite;
    const title       = strings('button.connect');

    const textInfoIos = wifi && wifi.info_message_ios ? wifi.info_message_ios : ''
    const textInfoAndroid = wifi && wifi.info_message_android ? wifi.info_message_android : ''

    return (
      <View style={{justifyContent:'center', alignItems: 'center',}}>
        <Button
          title={!isLoading ? title : ''}
          containerViewStyle={ [Buttons.containerButtonHalfWidth, styles.containerButton] }
          buttonStyle={[buttonStyle, {height: 50}]}
          textStyle={ [Buttons.buttonText, textStyle, ] }
          color={Color.white}
          loading={isLoading}
          //disabledStyle={Buttons.buttonWhitePrimaryBorder}
          //disabled={wifiState === WifiState.CONNECTED}
          onPress={!isLoading ? this._onPressButton : null}
        />


        {
          (textInfoIos && Platform.OS === 'ios') || (textInfoAndroid && Platform.OS !== 'ios') ?
            <Text style={[Texts.textNormal, { fontWeight: '700', textDecorationLine: 'underline'}]} onPress={() => {
              Routing.route(Routing.lightBoxWifi, {
                title: strings('wifi.wifiHelpTitle'),
                longDescription: Platform.OS === 'ios' ? textInfoIos : textInfoAndroid })}}>
              {strings('wifi.wifiHelpButton')}
            </Text>
            :
            <View/>
        }

      </View>
    )
  }

  renderButtonCopyToClipboard() {
    const title = strings('button.copyToClipboard');

    return (
      <Button
        title={title}
        containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
        buttonStyle={Buttons.buttonPrimary}
        textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
        color={Color.white}
        onPress={this._onPressButtonCopy}
      />
    )
  }

  renderContent() {
    // Not compatible with iOS version < 11
    if (!this.state.available) {
      return (
        <View>
          {this.renderDescriptionIncompatible()}
          {this.renderDescriptionInfoWifiSettings()}
          {this.renderButtonCopyToClipboard()}
        </View>
      );
    }

    // Compatibles devices iOS and Android
    return this.renderButton();
  }

  renderDescription() {
    const { shop } = this.props;
    const { wifiState } = this.state;
    const storeName   = ShopActions.getShopName(shop);
    /*
    const description = wifiState === WifiState.CONNECTED
      ? strings('wifi.descriptionConnected', {store: storeName})
      : strings('wifi.descriptionDisconnected');

     */

    const description = strings('wifi.wifiWithoutRestrictions');

    return (
      <Text style={ [Texts.textNormal, Texts.textColorGray, Texts.alignCenter, styles.containerContent, {fontWeight: "600"}] }>
        {description}
      </Text>
    )
  }

  renderDescriptionIncompatible() {
    // Not compatible with iOS version < 11
    if (!this.state.available) {
      return (
        <View style={styles.containerDescriptionIncompatible}>
          <Text style={ [Texts.textSmall, Texts.textColorSecondText, Texts.alignCenter] }>
            {strings('wifi.descriptionNoCompatible')}
          </Text>
        </View>
      )
    }

    // Compatibles devices iOS and Android
    return <View/>;
  }

  renderDescriptionInfoWifiSettings() {
    const { shop } = this.props;
    const label = strings('label.networkName');
    const ssid  = ShopActions.getShopWifiSSID(shop);

    return (
      <View style={styles.containerInfoWifi}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack, styles.containerInfoLabel] }>
          {label}
        </Text>
        <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold, Texts.alignRight, styles.containerInfoSSID]}>
          {ssid}
        </Text>
      </View>
    )
  }

  renderLoading() {
    return (
      <View style={styles.containerLoading}>
        <Loading transparent={true} visible={true} />
      </View>
    )
  }

  renderLogo(){
    return (
      <View style={styles.containerImage}>
        <Image
          source={localAssets.icWifi}
          style={{ height: '80%', width: '80%'}}
          resizeMode={'contain'}
        />
      </View>
    )
  }

  renderShop(){
    const { shop, userIsLocalized } = this.props;
    const shopName = shop && shop.name ? shop.name : "";

    return(
      <View style={styles.containerTop}>
        <ShopHomeTop
          shopName={shopName}
          isNotification={userIsLocalized}
          onPress={this._onPressChangeShop}
        />
      </View>
    )
  }

  /** CALLBACKS */
  _callbackCancelWifi = () => {
    Routing.pop();
  };

  _callbackSuccessWifi = () => {
    this.props.setUserExtraInfoWifi();
    this._initializeWifi();
  };

  /** PRIVATE METHODS */
  _checkApiAvailable = () => {
    WifiActions.getApiAvailable(
      () => {
        if (__DEV__) console.log("getApiAvailable - NOT available");
        this.setState({available: false});
      },
      () => {
        if (__DEV__) console.log("getApiAvailable - Available");
        this.setState({available: true});
      }
    );
  };

  _checkExtraInfoWifi = () => {
    const { acceptWifi } = this.props;

    if (acceptWifi === true) {
      this._initializeWifi();
      return;
    }

    Routing.route(Routing.lightBoxRGPD, {
      typeRGPD: LightBoxRGPD.WIFI,
      callbackCancel: this._callbackCancelWifi,
      callbackSuccess: this._callbackSuccessWifi,
    });
  };

  _checkSSIDConnection = (ssid, onlyCheck) => {
    const { defaultWifi, shop } = this.props;
    const shopSSID = ShopActions.getShopWifiSSID(shop);
    const newSsid = ShopActions.getWifiNewSSID(defaultWifi);
    this.internal.isButtonPressed = false;

    // Wifi is disconnected
    if (ssid !== shopSSID && ssid !== newSsid) {
      this._updateWifiState(WifiState.DISCONNECTED);
      return;
    }

    // TODO Check this ??
    //  If (ssid === shopSSID && onlyCheck === true) => Check the WIFI date of json and if it's different than redux's date (the last connection),
    //  retry connection with this._connectWifi().

    // Wifi SSID is equal than shopSSID => Update state only
    if (onlyCheck === true) {
      this._updateWifiState(WifiState.CONNECTED);
      return
    }

    // Wifi SSID is equal than shopSSID => Connect/Reconnect to the ssid of the shop
    this._connectWifi(ssid);
  };

  _checkSSIDIntoWifiList = (onlyCheck) => {
    const { shop, defaultWifi} = this.props;
    const shopSSID = ShopActions.getShopWifiSSID(shop);
    const newSsid = ShopActions.getWifiNewSSID(defaultWifi);

    WifiActions.getWifiList(shopSSID, newSsid,
      () => {
        if (__DEV__) console.log("_checkSSIDIntoWifiList - Error");
        this._showWifiErrorConnection();
      },
      (ssid) => {
        if (__DEV__) console.log("_checkSSIDIntoWifiList - Success");
        this._checkSSIDConnection(ssid, onlyCheck);
      }
    );
  };

  _connectWifi = (ssidConnect) => {
    const { shop, wifi } = this.props;
    const ssid     = ShopActions.getShopWifiSSID(shop);
    const pass     = ShopActions.getShopWifiPassword(shop);
    const cipher   = ShopActions.getShopWifiCipherType(shop);

    if (ssidConnect !== ssid && Platform.OS !== 'ios'){
      return WifiActions.wifiConnect(
        ssidConnect, '', '', wifi, null,
        () => {
          if (__DEV__) console.log("wifiConnect - Error");
          this._updateWifiState(WifiState.DISCONNECTED);
          // DialogManager.singleAlert(strings('wifi.error.impossibleToConnectSSID', {ssid}));  // TODO Show alert if connection fail??
        },
        () => {
          if (__DEV__) console.log("wifiConnect - Success");
          this._updateWifiState(WifiState.CONNECTED);
        }
      );
    }

    WifiActions.wifiConnect(
      ssid, pass, cipher, wifi, ssidConnect,
      () => {
        if (__DEV__) console.log("wifiConnect - Error");
        this._updateWifiState(WifiState.DISCONNECTED);
        // DialogManager.singleAlert(strings('wifi.error.impossibleToConnectSSID', {ssid}));  // TODO Show alert if connection fail??
      },
      () => {
        if (__DEV__) console.log("wifiConnect - Success");
        this._updateWifiState(WifiState.CONNECTED);
      }
    );
  };

  _initializeWifi = () => {
    this._checkApiAvailable();
    this._stepFirst(true);
    this._intervalStart();


  };

  _intervalEnd = () => {
    if (!this.interval) {
      return;
    }

    clearInterval(this.interval);
  };

  _intervalStart = () => {
    this.interval = setInterval(() => {
      // this._stepSecond();
      this._stepThird(true);
    }, INTERVAL);
  };

  _onPressButton = async() => {
    const { wifiState } = this.state;
    const { shop } = this.props;
    const ssid = ShopActions.getShopWifiSSID(shop);
    this.internal.isButtonPressed = true;

    // Wifi is connected -> Disconnect
    if (wifiState === WifiState.CONNECTED) {

      const currentSsid = await wifiGetCurrentWifiSSID();

      const { defaultWifi } = this.props;
      const newSsid = ShopActions.getWifiNewSSID(defaultWifi);

      if (currentSsid === newSsid) {
        this.props.apiGetWifiUrl();
      }

      if (currentSsid === null){
        this._updateWifiState(WifiState.DISCONNECTED);
      }

      return;
    }

    // Wifi is disconnected -> Connect
    if (wifiState === WifiState.DISCONNECTED) {
     this._stepFirst(false);
    }
  };

  _onPressButtonCopy = async() => {
    const { shop } = this.props;
    const password = ShopActions.getShopWifiPassword(shop);
    DialogManager.singleAlertOneButton("password", "p"+password);
    await Clipboard.setString(password);
    WifiActions.openSettings();
  };

  _onPressChangeShop = () => {
    Routing.route(Routing.shopMap, {type: 'push', changeShop: true});
  };

  _showWifiErrorConnection = () => {
    // Avoid multiple alerts
    if (this.internal.isAlertActive) {
      return;
    }

    this.internal.isAlertActive = true;
    DialogManager.singleAlertOneButton(
      '',
      strings('wifi.error.impossibleToConnect'),
      () => {this.internal.isAlertActive = false}
    );
  };

  _showWifiErrorConnectionOtherWifi = () => {
    // Avoid multiple alerts
    if (this.internal.isAlertActive) {
      return;
    }

    this.internal.isAlertActive = true;
    DialogManager.singleAlertOneButton(
      '',
      strings('wifi.error.wifiAlreadyConnected'),
      () => {this.internal.isAlertActive = false}
    );
  };

  _stepFirst = (onlyCheck) => {
    WifiActions.getWifiPermission(
      () => {
        if (__DEV__) console.log("_stepFirst getWifiPermission - Error");
        DialogManager.singleAlert(strings('message.noPermissionWifi', {appName: strings('global.appName')}));
      },
      () => {
        if (__DEV__) console.log("_stepFirst getWifiPermission - Success");
        this._stepSecond(onlyCheck);
      }
    );
  };

  _stepSecond = (onlyCheck) => {
    WifiActions.getWifiEnabled(
      true,
      () => {
        if (__DEV__) console.log("_stepSecond getWifiEnabled - Error");
      },
      () => {
        if (__DEV__) console.log("_stepSecond getWifiEnabled - Success");
        this._stepThird(onlyCheck);
      }
    );
  };

  _stepThird = async (onlyCheck) => {
    const { wifiState } = this.state;
    const { defaultWifi, shop } = this.props;
    const shopSSID = ShopActions.getShopWifiSSID(shop);
    const newSsid = ShopActions.getWifiNewSSID(defaultWifi);
    if (wifiState === WifiState.CONNECTED) {

      const currentSsid = await wifiGetCurrentWifiSSID();

      const { defaultWifi } = this.props;
      const newSsid = ShopActions.getWifiNewSSID(defaultWifi);

      if (currentSsid === newSsid){
        this.props.apiGetWifiUrl();
      }

      if (currentSsid === null){
        this._updateWifiState(WifiState.DISCONNECTED);
      }
      return;
    }



    WifiActions.getWifiSSID(shopSSID,
      (error) => {
        if (__DEV__) console.log("_stepThird getWifiSSID - Error");

        if (error === 'unknown') {
          if (__DEV__) console.log("_stepThird getWifiSSID - Error unknown SSID");
          if (this.internal.isButtonPressed === false) {
            this._checkSSIDConnection(null, onlyCheck);
            return;
          }

          this._checkSSIDIntoWifiList(onlyCheck);
          return;
        }

       this._showWifiErrorConnection();
      },
      (ssid) => {
        if (__DEV__) console.log("_stepThird getWifiSSID - Success");

        if (shopSSID !== ssid && newSsid !== ssid) { //Different wifi
          if (Platform.OS === 'android' && !onlyCheck ){ //ANDROID
            if (onlyCheck){ //IOS
              return;
            }

            //WifiActions.wifiDisconnect(ssid);
            //this._updateWifiState(WifiState.DISCONNECTED);
            //this._stepThird();
            return
          }
          if (!onlyCheck){ //IOS
            this._showWifiErrorConnectionOtherWifi()
            return;
          }
        }

        this._checkSSIDConnection(ssid, onlyCheck);
      }
    );
  };

  _updateWifiState = (newState) => {
    this.setState({
      wifiState: newState
    });
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  containerButton: {
    marginTop: 0,
    padding: Style.PADDING
  },
  containerContent: {
    padding: Style.PADDING,
    paddingBottom: 0,
  },
  containerTop: {
    flex: 0.1,
  },
  containerDescriptionIncompatible: {
    padding: Style.PADDING
  },
  containerInfoLabel: {
    flex: 0.30
  },
  containerInfoSSID: {
    flex: 0.60
  },
  containerInfoWifi: {
    flexDirection: 'row',
    borderTopWidth: 0.5,
    borderBottomWidth: 0.5,
    borderTopColor: Color.lightGrey,
    borderBottomColor: Color.lightGrey,
    padding: Style.PADDING
  },
  containerImage: {
    flex:0.6,
    margin: Style.PADDING,
    marginTop: Style.PADDING5,
    justifyContent: 'center',
    alignItems: 'center'
  },
  containerLoading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
});

const mapStateToProps =({AppReducer, ShopHomeReducer, UserExtraInfoReducer}) => {
  const { defaultWifi, wifi } = AppReducer;
  const { shop } = ShopHomeReducer;
  const { acceptWifi } = UserExtraInfoReducer;
  return {
    defaultWifi, wifi,
    shop,
    acceptWifi,
  };
};

const mapStateToPropsAction = {
  apiGetWifiUrl,
  setUserExtraInfoWifi,
};

export default connect(mapStateToProps, mapStateToPropsAction)(WifiContainer);
