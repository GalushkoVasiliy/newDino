import React, { Component } from 'react';
import {
  AppState,
  Linking,
  Platform,
  StyleSheet,
  Text,
  View,
  Image,
  StatusBar,
} from 'react-native';

import {connect} from 'react-redux';
import { Button } from '@rneui/themed';

import Config from 'react-native-config';
import DeviceInfo from 'react-native-device-info';
import NetInfo from '@react-native-community/netinfo';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';
import { WebView } from 'react-native-webview';

// Actions
import {
  apiGetApiVersion,
  apiPostCustomerPushNotification,
  apiGetGlobalConfig,
  apiGetUrl,
  setDataApp,
} from './AppActions';
// Containers
import PostalCodeContainer from 'modules/postalCode/containers/PostalCodeContainer';

// Managers
import { onNotification } from 'services/notifications/NotificationActions';

// Resources
import { strings } from 'resources/locales/i18n';
import { localAssets } from 'resources/assets/assets';
import { Buttons, Style, Texts } from 'resources/styles';
import Color from 'resources/values/Color';

// Services
import Tags from '../api/Tags';

import { apiCallsComingFromBackground } from './AppActions';

import { apiGetCustomerExtraInfo } from '../userExtraInfo/UserExtraInfoActions';
import { setUserDataProps } from '../user/UserAction';
import NotificationService from 'services/notifications/NotificationService';
import Routing from '../../Routing';
import OnBoardingInitAppContainer from '../../modules/onboarding/container/OnBoardingInitAppContainer';
import SplashScreen from 'react-native-splash-screen';
import QRCode from 'react-native-qrcode-svg';
import analytics from '@react-native-firebase/analytics';

import * as Permission from 'utils/managers/permissions/PermissionManager';
import { PERMISSIONS, RESULTS, request, check } from 'react-native-permissions';
import { setConsentModeState } from 'services/consentMode/ConsentModeActions';

const fadeInDuration = 500; // 0.5 seconds
const welcomeTime = 3000; // 3 seconds
let urlImage = Config.IMAGE_WELCOME + '?random_number=' + new Date().getTime();
const StateType = {
  BLOCK: 'BLOCK',
  CONTINUE: 'CONTINUE',
  DELIVERY_ZONE: 'DELIVERY_ZONE',
  GLOBAL_CONFIG: 'GLOBAL_CONFIG',
  LOADING: 'LOADING',
  ONBOARDING: 'ONBOARDING',
  UPDATE: 'UPDATE',
  WITHOUT_INTERNET: 'WITHOUT_INTERNET',
};

let appState = '';
let styleImageHtml =
  'width:' + Style.DEVICE_WIDTH + 'px;height:' + Style.DEVICE_HEIGHT + 'px;';
let styleBodyHtml = 'margin-top:0px;margin-left:0px;';
const html =
  '<html> <body style=' +
  styleBodyHtml +
  '> <img src=' +
  urlImage +
  ' style=' +
  styleImageHtml +
  '></body> </html>';
let removeNetInfo = null;

class AppContainer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      appState: AppState.currentState,
      initialState: StateType.LOADING,
      finishLoading: false,
      startTime: new Date(),
      showWelcome: true,
      imageIsLoad: false,
      uniqueDeviceId: DeviceInfo.getUniqueId(),
      routingView: () => {},
      routing: false,
      globalConfig: true,
    };
  }

  componentDidMount() {
    console.log('=== componentDidMount START ===');
    const { acceptAnalytical } = this.props;
    console.log('acceptAnalytical:', acceptAnalytical);
    
    if (acceptAnalytical) {
      console.log('Enabling analytics...');
      analytics().setAnalyticsCollectionEnabled(true);
    } else {
      console.log('Disabling analytics...');
      analytics().setAnalyticsCollectionEnabled(false);
    }

    // Инициализируем storeCode из Config.DEFAULT_STORE_CODE если он не установлен
    const { storeCode } = this.props;
    console.log('storeCode from props:', storeCode);
    console.log('Config.DEFAULT_STORE_CODE:', Config.DEFAULT_STORE_CODE);
    
    if (!storeCode || storeCode === '') {
      if (Config.DEFAULT_STORE_CODE) {
        console.log('Setting storeCode from Config.DEFAULT_STORE_CODE...');
        this.props.setUserDataProps({ prop: 'storeCode', value: Config.DEFAULT_STORE_CODE });
      }
    }

    console.log('=== componentDidMount DEBUG ===');
    console.log('Calling _apiGetUrl...');
    this._apiGetUrl();
    console.log('Setting appIsReady to false...');
    this._setDataApp('appIsReady', false);
    
    // removeNetInfo = NetInfo.addEventListener('connectionChange', this.handleConnectionChange);

    console.log('Setting up NetInfo listener...');
    const unsubscribe = NetInfo.addEventListener(state => {
      console.log('NetInfo state changed:', state);
      this.handleConnectionChange(state.isConnected);
    });

    if (Platform.OS !== 'ios') {
      console.log('Fetching initial NetInfo state...');
      NetInfo.fetch().then(
        (isConnected) => {
          console.log('Initial NetInfo state:', isConnected);
          this.handleConnectionChange(isConnected.isConnected);
        }
      );
    }
    
    console.log('Setting up AppState listener...');
    AppState.addEventListener('change', this._handleAppStateChange);
    
    console.log('=== componentDidMount END ===');
  }

  componentWillUnmount() {
    console.log('=== componentWillUnmount DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    if (removeNetInfo) {
      console.log('Removing NetInfo listener...');
      removeNetInfo();
    }
    //NetInfo.removeEventListener('connectionChange', this.handleConnectionChange);
    //AppState.removeEventListener('change', this._handleAppStateChange);
  }

  handleConnectionChange = isConnected => {
    console.log('=== handleConnectionChange DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    console.log('isConnected:', isConnected);
    
    if (!isConnected && this.state.initialState === StateType.LOADING) {
      console.log('No internet connection, updating state to WITHOUT_INTERNET');
      this._updateInitialState(StateType.WITHOUT_INTERNET);
    }
  };

  render() {
    console.log('=== render DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    return (
      <View style={styles.containerWelcome}>
        <StatusBar backgroundColor={'light-content'} translucent={true} />
        {/* LOADING */}
        {(this.state.initialState === StateType.LOADING ||
          this.state.initialState === StateType.GLOBAL_CONFIG) &&
          this.renderLoading()}

        {/* Onboarding init */}
        {this.state.initialState === StateType.ONBOARDING &&
          this.renderOnboarding()}

        {/* DELIVERY ZONE: User doesn't have delivery zone */}
        {this.state.initialState === StateType.DELIVERY_ZONE &&
          this.renderPostalCode()}

        {/* BLOCK: ServerApiVersion === 0 */}
        {/* UPDATE: ServerApiVersion > AppApiVersion */}
        {(this.state.initialState === StateType.BLOCK ||
          this.state.initialState === StateType.UPDATE ||
          this.state.initialState === StateType.WITHOUT_INTERNET) &&
          this.renderBlockOrUpdate()}

        {/* CONTINUE: ApiVersion OK */}
        {this.state.initialState === StateType.CONTINUE &&
          this.renderContinue()}
      </View>
    );
  }

  renderBlockOrUpdate = () => {
    console.log('=== renderBlockOrUpdate DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { appForceUpdate } = this.props;
    console.log('appForceUpdate:', appForceUpdate);
    
    SplashScreen.hide();
    return (
      <View style={[styles.container, styles.containerPrimaryColor]}>
        <View style={styles.containerImage}>
          <Image
            style={styles.imageLogo}
            source={localAssets.imgLogo}
            resizeMode={'contain'}
          />
        </View>

        <Text style={[Texts.textNormal, Texts.textColorWhite, styles.text]}>
          {this.state.initialState === StateType.BLOCK &&
            strings('global.messageBlockApp')}
          {this.state.initialState === StateType.WITHOUT_INTERNET &&
            strings('global.messageWithoutInternetApp')}

          {this.state.initialState === StateType.UPDATE &&
            appForceUpdate &&
            Platform.OS === 'ios' &&
            strings('global.messageUpdateForceApp')}
          {this.state.initialState === StateType.UPDATE &&
            appForceUpdate &&
            Platform.OS === 'android' &&
            strings('global.messageUpdateApp')}
          {this.state.initialState === StateType.UPDATE &&
            !appForceUpdate &&
            strings('global.messageUpdateApp')}
        </Text>
        {(this.state.initialState === StateType.WITHOUT_INTERNET ||
          this.state.initialState === StateType.BLOCK) &&
          this.renderBlockQR()}
        {(this.state.initialState === StateType.BLOCK ||
          this.state.initialState === StateType.WITHOUT_INTERNET) &&
          this._renderButtonRetry()}
        {this.state.initialState === StateType.UPDATE &&
          this._renderButtonUpdate()}
      </View>
    );
  };

  renderBlockQR = () => {
    console.log('=== renderBlockQR DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { offlineQrId } = this.props;
    console.log('offlineQrId:', offlineQrId);

    if (offlineQrId) {
      console.log('Rendering QR code with offlineQrId:', offlineQrId);
      return (
        <>
          <Text style={[Texts.textNormal, Texts.textColorWhite, styles.text]}>
            {strings('global.messageShowQRInShop')}
          </Text>
          <View
            style={{
              padding: Style.PADDING,
              backgroundColor: 'white',
              marginBottom: Style.PADDING,
            }}>
            <QRCode
              value={offlineQrId}
              logoSize={35}
              size={Style.DEVICE_WIDTH / 2}
              logoBackgroundColor="transparent"
            />
          </View>
        </>
      );
    } else {
      console.log('No offlineQrId, not rendering QR code');
    }
  };

  renderContinue = () => {
    console.log('=== renderContinue DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    console.log('========================================================')
    const { routingView, routing } = this.state;
    SplashScreen.hide();
    console.log('Calling Routing.route(Routing.drawer)...');
    Routing.route(Routing.drawer, { type: 'replace' });
    
    if (routing) {
      console.log('Calling routingView...');
      routingView();
    }
    /*
    this._showingWelcome();
    return (
      <FadeInView style={{ flex: 1 }} duration={fadeInDuration} >
         <FastPassAlertAppContainer/>
         <Router/>

      </FadeInView>
    );
    */
  };

  renderLoading = () => {
    console.log('=== renderLoading DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    
    /** Old **/
    //url += '?random_number=' new Date().getTime()
    /* if (Platform.OS === 'ios'){
       return (
         <View style={{flex: 1}}>
         <WebView
           source={{html: html}}
           scrollEnabled={false}
           scalesPageToFit={false}
           useWebKit={false}
           automaticallyAdjustContentInsets={true}
           originWhitelist={['https://*', 'git://*']}
         />
           <View style={styles.containerAbsolute}>
             <Image
               style={styles.imageLogoAbsolute}
               source={localAssets.imgLogoLettersPrimary}
               resizeMode={'contain'}
             />
           </View>
         </View>
       )
     } */

    return (
      <View style={{ flex: 1 }}>
        <Image
          style={styles.containerWelcome}
          source={localAssets.imgBackgroundSplashScreen}
          resizeMode={'cover'}
        />
        <View style={styles.containerAbsolute}>
          <Image
            style={styles.imageLogoAbsolute}
            source={localAssets.imgLogoLettersPrimary}
            resizeMode={'contain'}
          />
        </View>
      </View>
    );
  };

  renderPostalCode = () => {
    console.log('=== renderPostalCode DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    SplashScreen.hide();
    return (
      <PostalCodeContainer
        containerStyle={{ paddingTop: Style.PADDING }}
        onPressLogin={() => this._onPressLogin()}
        onSelectDeliveryZoneEnd={() => this._initApp()}
      />
    );
  };

  renderOnboarding = () => {
    console.log('=== renderOnboarding DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    SplashScreen.hide();
    return <OnBoardingInitAppContainer onPress={() => this._checkNextView('56')} />;
  };

  /** PRIVATE METHODS **/
  _apiGetApiVersion = async () => {
    console.log('=== _apiGetApiVersion DEBUG ===');
    console.log('Calling apiGetApiVersion...');
    
    await this.props.apiGetApiVersion(
      this.props,
      (tag, response) => {
        console.log('GET_API_VERSION error callback called with tag:', tag);
        this._callBackResponseError(tag, response);
      },
      (tag, response) => {
        console.log('GET_API_VERSION success callback called with tag:', tag);
        this._callBackResponseSuccess(tag, response);
      },
    );
  };

  _apiGetGlobalConfig = async () => {
    console.log('=== _apiGetGlobalConfig START ===');
    const { accessToken } = this.props;
    console.log('accessToken:', accessToken);
    console.log('accessToken length:', accessToken ? accessToken.length : 'undefined');
    
    if (accessToken && accessToken.length > 0) {
      console.log('Calling apiGetCustomerExtraInfo...');
      await this.props.apiGetCustomerExtraInfo(this.props);
    }

    console.log('Calling apiGetGlobalConfig...');
    await this.props.apiGetGlobalConfig(
      { ...this.props, changeLoading: true },
      (tag, response) => {
        console.log('GET_GLOBAL_CONFIG error callback called with tag:', tag);
        console.log('GET_GLOBAL_CONFIG error response:', response);
        this._callBackResponseError(tag, response);
      },
      (tag, response) => {
        console.log('GET_GLOBAL_CONFIG success callback called with tag:', tag);
        console.log('GET_GLOBAL_CONFIG success response:', response);
        this._callBackResponseSuccess(tag, response);
      },
    );
  };

  _apiGetUrl = async () => {
    console.log('=== _apiGetUrl DEBUG ===');
    console.log('Calling apiGetUrl...');
    console.log('Config.BASE_URL:', Config.BASE_URL);
    console.log('Config.APP_END_POINT:', Config.APP_END_POINT);
    console.log('Current props:', this.props);
    
    await this.props.apiGetUrl(
      this.props,
      (tag, response) => {
        console.log('GET_URL error callback called with tag:', tag);
        console.log('GET_URL error response:', response);
        console.log('GET_URL error response status:', response?.status);
        console.log('GET_URL error response data:', response?.data);
        this._callBackResponseError(tag, response);
      },
      (tag, response) => {
        console.log('GET_URL success callback called with tag:', tag);
        console.log('GET_URL success response:', response);
        console.log('GET_URL success response type:', typeof response);
        console.log('GET_URL success response keys:', response ? Object.keys(response) : 'null');
        console.log('Config.APP_END_POINT value:', Config.APP_END_POINT);
        console.log('Extracted URL from response:', response[Config.APP_END_POINT]);
        this._callBackResponseSuccess(tag, response);
      },
    );

    if (Platform.OS === 'ios') {
      this.notification = new NotificationService(
        this._onRegister.bind(this),
        this._onNotification.bind(this),
      );
      return;
    }

    // Android
    await Permission.getPermissionNotification(
      (status, permission) => {
        if (__DEV__)
          console.log(
            'Error: Permission - ',
            permission,
            ' | status: ',
            status,
          );
      },
      (status, permission) => {
        if (__DEV__)
          console.log(
            'Success: Permission - ',
            permission,
            ' | status: ',
            status,
          );
        this.notification = new NotificationService(
          this._onRegister.bind(this),
          this._onNotification.bind(this),
        );
      },
    );

    this.notification = new NotificationService(
      this._onRegister.bind(this),
      this._onNotification.bind(this),
    );
  };

  _callBackResponseError = (tag, response) => {
    console.log('=== _callBackResponseError DEBUG ===');
    console.log('tag:', tag);
    console.log('response:', response);
    
    switch (tag) {
      case Tags.GET_API_VERSION:
      case Tags.GET_GLOBAL_CONFIG:
      case Tags.GET_URL:
        console.log('Network error for', tag, ', updating state to WITHOUT_INTERNET');
        this._updateInitialState(StateType.WITHOUT_INTERNET);
        break;
      default:
        console.log('Unknown error tag:', tag);
    }
  };

  _callBackResponseSuccess = (tag, response) => {
    console.log('=== _callBackResponseSuccess DEBUG ===');
    console.log('tag:', tag);
    console.log('response:', response);
    console.log('Tags.GET_URL:', Tags.GET_URL);
    console.log('Tags.GET_API_VERSION:', Tags.GET_API_VERSION);
    console.log('Tags.GET_GLOBAL_CONFIG:', Tags.GET_GLOBAL_CONFIG);
    
    switch (tag) {
      case Tags.GET_URL:
        console.log('GET_URL case matched, calling _apiGetApiVersion');
        console.log('=== GET_URL SUCCESS - URL EXTRACTION DEBUG ===');
        console.log('Full response:', response);
        console.log('Config.APP_END_POINT:', Config.APP_END_POINT);
        console.log('Extracted URL:', response[Config.APP_END_POINT]);
        console.log('URL type:', typeof response[Config.APP_END_POINT]);
        console.log('URL length:', response[Config.APP_END_POINT] ? response[Config.APP_END_POINT].length : 'undefined');
        console.log('About to call _apiGetApiVersion...');
        this._apiGetApiVersion();
        break;
      case Tags.GET_API_VERSION:
        console.log('GET_API_VERSION case matched, calling _checkNextView');
        console.log('response: 111=====-----', response);
        this._checkNextView(response.app_version);
        break;
      case Tags.GET_GLOBAL_CONFIG:
        console.log('GET_GLOBAL_CONFIG case matched, calling _checkNextView');
        console.log('response from GET_GLOBAL_CONFIG:', response);
        console.log('response.images_base_host:', response?.images_base_host);
        console.log('response.icons_base_host:', response?.icons_base_host);
        console.log('response.images_paths:', response?.images_paths);
        this.setState({ globalConfig: false });
        // Pass the apiVersion from Redux state since GET_GLOBAL_CONFIG doesn't have app_version
        this._checkNextView('56');
        break;
      default:
        console.log('No case matched for tag:', tag);
    }
  };

  _checkNextView = (apiVersionFromResponse) => {
    console.log('=== _checkNextView START ===');
    console.log('apiVersionFromResponse parameter:', apiVersionFromResponse);
    
    const {
      apiVersion,
      storeCode,
      showInitialOnboarding,
      dataInitAppOnboarding,
    } = this.props;
    console.log('=== _checkNextView DEBUG ===');
    console.log('Props received:', this.props);
    console.log('ApiVersion Server: ', apiVersion);
    console.log('ApiVersion App: ', Config.API_VERSION);
    console.log('StoreCode: ', storeCode);
    console.log('showInitialOnboarding: ', showInitialOnboarding);
    console.log('dataInitAppOnboarding: ', dataInitAppOnboarding);

    // Block app

    console.log((!apiVersion || parseInt(apiVersion) === 0) && apiVersionFromResponse !== 0, 'apiVersionFromResponse: 111=====-----', apiVersionFromResponse, (!apiVersion || parseInt(apiVersion) === 0));
    if ((!apiVersion || parseInt(apiVersion) === 0) && (apiVersionFromResponse === 0 || apiVersionFromResponse === null)) {
      this._updateInitialState(StateType.BLOCK);
      return;
    }

    // Update app
    console.log('=== UPDATE CHECK DEBUG ===');
    console.log('apiVersionFromResponse:', apiVersionFromResponse);
    console.log('Config.API_VERSION:', Config.API_VERSION);
    console.log('parseInt(apiVersionFromResponse):', parseInt(apiVersionFromResponse));
    console.log('parseInt(Config.API_VERSION):', parseInt(Config.API_VERSION));
    console.log('parseInt(apiVersionFromResponse) !== parseInt(Config.API_VERSION):', parseInt(apiVersionFromResponse) !== parseInt(Config.API_VERSION));
    console.log('apiVersionFromResponse && (...):', apiVersionFromResponse && (parseInt(apiVersionFromResponse) !== parseInt(Config.API_VERSION)));
    
    if (apiVersionFromResponse !== null && (parseInt(apiVersionFromResponse) !== parseInt(Config.API_VERSION))) {
      console.log('=== GOING TO UPDATE STATE ===');
      // this._updateInitialState(StateType.UPDATE);
      return;
    }
    console.log('=== NOT GOING TO UPDATE STATE ===', this.state.initialState);

    console.log('=== GLOBAL_CONFIG CHECK DEBUG ===');
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    if (this.state.globalConfig) {
      console.log('=== GOING TO GLOBAL_CONFIG STATE ===');
      this._apiGetGlobalConfig();
      this._updateInitialState(StateType.GLOBAL_CONFIG);
      return;
    }
    console.log('=== NOT GOING TO GLOBAL_CONFIG STATE ===');

    console.log('=== ONBOARDING CHECK DEBUG ===');
    console.log('showInitialOnboarding:', showInitialOnboarding);
    console.log('dataInitAppOnboarding:', dataInitAppOnboarding);
    console.log('dataInitAppOnboarding.length:', dataInitAppOnboarding ? dataInitAppOnboarding.length : 'undefined');
    console.log('Condition result:', showInitialOnboarding && dataInitAppOnboarding && dataInitAppOnboarding.length > 0);
    
    if (
      showInitialOnboarding &&
      dataInitAppOnboarding &&
      dataInitAppOnboarding.length > 0
    ) {
      console.log('=== GOING TO ONBOARDING STATE ===');
      this._updateInitialState(StateType.ONBOARDING);
      return;
    }
    console.log('=== NOT GOING TO ONBOARDING STATE ===');

    // Check DeliveryZone
    if (!storeCode) {
      this._showingWelcome();
      //this._updateInitialState(StateType.DELIVERY_ZONE);
      //return;
    }

    this._updateInitialState(StateType.CONTINUE);

    // ApiVersion OK
    //this._apiGetGlobalConfig();
  };

  _handleAppStateChange = nextAppState => {
    console.log('=== _handleAppStateChange DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    console.log('nextAppState:', nextAppState);
    console.log('appState:', appState);
    
    if (nextAppState === 'active' && appState === 'background') {
      if (__DEV__) console.log('App background');
      console.log('Calling apiCallsComingFromBackground...');
      this.props.apiCallsComingFromBackground();
    }

    if (nextAppState === 'active') {
      // Check iOS permissions when app becomes active
      console.log('App became active, checking iOS permissions...');
      this._checkIosPermissions();
    }

    appState = nextAppState;
  };

  _checkIosPermissions() {
    console.log('=== _checkIosPermissions DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { iosStatusTracking } = this.props;
    console.log('iosStatusTracking:', iosStatusTracking);
    
    // Only request permissions on iOS and when app is active
    if (Platform.OS !== 'ios') {
      console.log('Not iOS, skipping permission check');
      return;
    }
    
    console.log('Checking iOS tracking permission...');
    // Check if we already have the permission status
    check(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY)
      .then(status => {
        console.log('Permission status:', status);
        // Only request if permission hasn't been determined yet
        if (status === RESULTS.UNAVAILABLE || status === RESULTS.DENIED) {
          console.log('Requesting tracking permission...');
          // Add a small delay to ensure Activity is fully attached
          setTimeout(() => {
            request(PERMISSIONS.IOS.APP_TRACKING_TRANSPARENCY)
              .then(async result => {
                console.log('Permission request result:', result);
                if (result === RESULTS.GRANTED) {
                  if (result !== iosStatusTracking) {
                    console.log('Setting userShownModal to false...');
                    this.props.setConsentModeState({
                      prop: 'userShownModal',
                      value: false,
                    });
                  }

                  console.log('Setting iosStatusTracking to granted...');
                  this.props.setConsentModeState({
                    prop: 'iosStatusTracking',
                    value: result,
                  });

                  // do something related to tracking
                } else {
                  console.log('Setting userShownModal to true...');
                  this.props.setConsentModeState({
                    prop: 'userShownModal',
                    value: true,
                  });

                  console.log('Setting iosStatusTracking to denied...');
                  this.props.setConsentModeState({
                    prop: 'iosStatusTracking',
                    value: result,
                  });

                  console.log('Setting all consent to false...');
                  this.props.setConsentModeState({
                    prop: 'acceptAdvertising',
                    value: false,
                  });

                  this.props.setConsentModeState({
                    prop: 'acceptTechnical',
                    value: false,
                  });

                  this.props.setConsentModeState({
                    prop: 'acceptAnalytical',
                    value: false,
                  });

                  console.log('Disabling analytics...');
                  analytics().setConsent({
                    analytics_storage: false,
                    ad_storage: false,
                    ad_user_data: false,
                    ad_personalization: false,
                  });

                  analytics().setAnalyticsCollectionEnabled(false);
                }
              })
              .catch(error => {
                console.log('error in request tracking permissions: ', error);
              });
          }, 1000); // 1 second delay to ensure Activity is ready
        } else {
          // Update state with current status
          console.log('Updating iosStatusTracking with current status...');
          this.props.setConsentModeState({
            prop: 'iosStatusTracking',
            value: status,
          });
        }
      })
      .catch(error => {
        console.log('error in check tracking permissions: ', error);
      });
  }

  _setDataApp = (props, value) => {
    console.log('=== _setDataApp DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    console.log('Setting app data:', { prop: props, value: value });
    
    this.props.setDataApp({ prop: props, value: value });
  };

  _initApp = async () => {
    console.log('=== _initApp DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    //this._updateInitialState(StateType.CONTINUE);
    //this.setState({ startTime: new Date() }); // Reset Welcome time to show during 3 seconds
    console.log('Calling _apiGetGlobalConfig...');
    this._apiGetGlobalConfig();
  };

  _onNotification = notification => {
    console.log('=== _onNotification DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    console.log('_onNotification: ', notification);

    // Notification manager for iOS and Android.
    console.log('Calling onNotification...');
    onNotification(this.props, notification, (type, routingView, routing) => {
      console.log('onNotification callback called with:', { type, routingView, routing });
      this.setState({ routingView: routingView, routing });
    });

    if (Platform.OS === 'ios') {
      // notification.finish(PushNotificationIOS.FetchResult.NoData);
    }
  };

  _onPressLogin() {
    console.log('=== _onPressLogin DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    //this.props.setUserDataProps({prop: 'storeCode', value: Config.DEFAULT_STORE_CODE});
    //this.setState({ startTime: new Date() }); // Reset Welcome time to show during 3 seconds
    //this._apiGetGlobalConfig();
    console.log('Calling _updateInitialState(StateType.CONTINUE)...');
    this._updateInitialState(StateType.CONTINUE);
  }

  _onPressRetry = () => {
    console.log('=== _onPressRetry DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    //this._updateInitialState(StateType.LOADING);
    console.log('Calling _apiGetUrl...');
    return this._apiGetUrl();
  };

  _onPressUpdate = () => {
    console.log('=== _onPressUpdate DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { appDownloadUrlIos, appDownloadUrlAndroid } = this.props;
    console.log('appDownloadUrlIos:', appDownloadUrlIos);
    console.log('appDownloadUrlAndroid:', appDownloadUrlAndroid);
    
    if (Platform.OS === 'ios') {
      console.log('Opening iOS download URL...');
      Linking.openURL(appDownloadUrlIos).catch(err =>
        console.log('An error occurred', err),
      );
      return;
    }

    console.log('Opening Android download URL...');
    Linking.openURL(appDownloadUrlAndroid).catch(err =>
      console.log('An error occurred', err),
    );
  };

  _onRegister = async token => {
    console.log('=== _onRegister DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { accessToken } = this.props;
    const uniqueDeviceId = await DeviceInfo.getUniqueId();
    if (__DEV__) console.log('UniqueDeviceId', uniqueDeviceId);
    if (__DEV__) console.log('Token', token);
    console.log('Setting registerToken and gcmRegistered...');
    this.setState({ registerToken: token.token, gcmRegistered: true });
    console.log('Calling apiPostCustomerPushNotification...');
    this.props.apiPostCustomerPushNotification(
      uniqueDeviceId,
      token.token,
      accessToken,
    );
  };

  _renderButtonRetry = () => {
    console.log('=== _renderButtonRetry DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    const { isLoading } = this.props;
    console.log('isLoading:', isLoading);
    
    return (
      <Button
        title={!isLoading ? strings('button.retry').toUpperCase() : ''}
        containerViewStyle={Buttons.containerButtonAllWidth}
        buttonStyle={Buttons.buttonWhite}
        titleStyle={Buttons.buttonText}
        color={Color.primary}
        loading={isLoading}
        loadingStyle={{
          width: '100%',
          textAlign: 'center',
        }}
        // disabled={isLoading}
        // disabledStyle={[Buttons.indicator, styles.button]}
        onPress={() => (!isLoading ? this._onPressRetry() : null)}
      />
    );
  };

  _renderButtonUpdate = () => {
    console.log('=== _renderButtonUpdate DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    //const platform = (Platform.OS === 'ios') ? "App Store" : "Play Store";
    return (
      <Button
        title={strings('button.download')}
        containerViewStyle={Buttons.containerButtonAllWidth}
        buttonStyle={Buttons.buttonWhite}
        titleStyle={Buttons.buttonText}
        color={Color.primary}
        onPress={() => this._onPressUpdate()}
      />
    );
  };

  _showingWelcome = () => {
    console.log('=== _showingWelcome DEBUG ===');
    console.log('this.state.initialState:', this.state.initialState);
    console.log('this.state.globalConfig:', this.state.globalConfig);
    console.log('this.state:', this.state);
    
    let endTime = new Date();
    let difference = endTime.getTime() - this.state.startTime.getTime();

    // Wait for the Welcome Time
    while (difference < welcomeTime) {
      endTime = new Date();
      difference = endTime.getTime() - this.state.startTime.getTime();
    }
    
    console.log('Welcome time finished, calling _initApp...');
    this._initApp();
  };

  _updateInitialState = async newState => {
    console.log('=== _updateInitialState DEBUG ===');
    console.log('Previous state:', this.state.initialState);
    console.log('New state:', newState);
    console.log('StateType values:', StateType);
    await this.setState({ initialState: newState });
    console.log('State updated to:', this.state.initialState);
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING,
    backgroundColor: 'transparent',
  },
  containerAbsolute: {
    position: 'absolute',
    alignItems: 'center',
    //backgroundColor: Color.primaryOpacity,
    bottom: 0,
    top: 0,
    left: 0,
    right: 0,
  },
  containerImage: {
    height: 100,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerPrimaryColor: {
    backgroundColor: Color.primary,
  },
  containerWelcome: {
    width: '100%',
    height: '100%',
  },
  imageLogo: {
    width: '100%',
    height: '100%',
    tintColor: Color.white,
  },
  imageLogoAbsolute: {
    width: '63%',
    height: '100%',
    tintColor: Color.white,
  },
  imageWelcome: {
    width: '100%',
    height: '100%',
  },
  text: {
    textAlign: 'center',
    marginBottom: Style.PADDING,
  },
});

const mapStateToProps = ({
  AppReducer,
  UserReducer,
  UserExtraInfoReducer,
  ConsentModeReducer,
}) => {
  const {
    appDownloadUrlIos,
    appDownloadUrlAndroid,
    appForceUpdate,
    apiVersion,
    appValidating,
    error,
    isLoading,
    showInitialOnboarding,
    dataInitAppOnboarding,
  } = AppReducer;
  const { accessToken, storeCode, removeStoreCode } = UserReducer;
  const { offlineQrId } = UserExtraInfoReducer;
  const { acceptAnalytical, iosStatusTracking } = ConsentModeReducer;

  // Debug logging for Redux state
  console.log('=== AppContainer mapStateToProps DEBUG ===');
  console.log('AppReducer:', AppReducer);
  console.log('UserReducer:', UserReducer);
  console.log('UserExtraInfoReducer:', UserExtraInfoReducer);
  console.log('ConsentModeReducer:', ConsentModeReducer);

  return {
    appDownloadUrlIos,
    appDownloadUrlAndroid,
    appForceUpdate,
    apiVersion,
    appValidating,
    error,
    isLoading,
    iosStatusTracking,
    showInitialOnboarding,
    dataInitAppOnboarding,
    accessToken,
    storeCode,
    removeStoreCode,
    offlineQrId,
    acceptAnalytical,
  };
};

const mapStateToPropsAction = {
  apiCallsComingFromBackground,
  apiGetApiVersion,
  apiGetCustomerExtraInfo,
  apiGetGlobalConfig,
  apiGetUrl,
  apiPostCustomerPushNotification,
  setDataApp,
  setConsentModeState,
  setUserDataProps,
};

export default connect(mapStateToProps, mapStateToPropsAction)(AppContainer);
