import React, { Component } from 'react';
import {AppState, StyleSheet, Text, View, ImageBackground, TouchableOpacity} from 'react-native';
import {connect} from 'react-redux';
import moment from 'moment';
import QRCode from 'react-native-qrcode-svg';

// Actions
import {
  downloadWallet,
  getCodeQr,
  getShopDigitalTicketEnabled,
  getShopDinoTurnEnabled, getShopsX360,
  getWallet,
  setCurrentShop
} from 'modules/shopHome/ShopHomeActions';

// Components
import {AsyncImage} from 'components';
import ShopHomeTop from 'modules/shopHome/components/ShopHomeTop';
import ShopHomeItem from 'modules/shopHome/components/ShopHomeItem';

// Resources
import {localAssets} from 'resources/assets/assets';
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';

// Services
import {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  setUserExtraInfoLocation, setUserExtraInfoState
} from 'services/userExtraInfo/UserExtraInfoActions';
import {getHasAffluenceInfo, getShopWifiEnabled} from './ShopHomeActions';
import DialogManager from '../../utils/managers/DialogManager';
import {filterShop, getDistanceFromLatLonInKm} from '../shop/ShopActions';
import {LightBoxRGPD} from '../lightBox/LightBoxTypes';
import CouponsManager from '../myAccount/coupones/managers/CouponsManager';

import Geolocation from '@react-native-community/geolocation';
import {LinkLegalSeparator} from "../../services/app/AppTypes";
import {getQrImage, getQrLabel} from "../../services/app/manager/AppManager";


let appState = '';
class ShopHomeContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      userPosition: null,
      calculateCurrentPosition: false,
      errorImage: false,
    }
  }

  async componentDidMount() {
    const { data, shop, x360StoreCode } = this.props;
    //await this._apiGetCustomerExtraInfo();
    this._getCurrentPositionChangeShop();

    try {
      AppState.addEventListener('change', this._handleAppStateChange);
    } catch (error) {
      console.log('Error removing AppState listener:', error);
    }
  }

  componentWillReceiveProps (nextProps) {
    if (nextProps.offlineQrId !== this.props.offlineQrId ) {
      this.setState({errorImage: false})
    }

    if (this.state.calculateCurrentPosition && Routing.currentScene() === Routing.shopHome ) {
      this.setState({ calculateCurrentPosition: false })
      this._getCurrentPositionChangeShop();
    }
  }

  componentWillUnmount() {
    try {
      if (AppState.removeEventListener) {
        AppState.removeEventListener('change', this._handleAppStateChange);        
      }
    } catch (error) {
      console.log('Error removing AppState listener:', error);
    }
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderShop()}
        {this.renderCodeQrAndWallet()}
        {this.renderOptions()}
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

  renderCodeQrAndWallet(){
    const { imagesBaseHost, imagesPaths, qrAccessToken, qrPaths, qrId, offlineQrId, x360Config } = this.props;
    const { errorImage } = this.state;
    const { qr }    = imagesPaths;
    const { users } = qrPaths;
    const imageQr   = getCodeQr(imagesBaseHost, qr, users, qrId);

    const {} = this.props;

    const qrImage = getQrImage(x360Config)


    return(
      <View style={styles.containerContent}>
        <View style={styles.containerContentMiddle} >
          <TouchableOpacity onPress={() => Routing.route(Routing.lightBoxQrCode, { placeholderImage: localAssets.icDino, imageQr, qrAccessToken, offlineQrId })} style={styles.containerContentMiddle}>
            <ImageBackground
              style={{ flex: 1, flexDirection: 'row', borderRadius: 10 }}
              source={qrImage ? {uri: imagesBaseHost+qrImage}: localAssets.imgCartQr}
              resizeMode={'stretch'}
            >

              <View style={[styles.containerImageLeft]} />

              {/* QR */}
              <View style={styles.containerImageRight}>

                {errorImage && offlineQrId ?
                  <QRCode
                    value={offlineQrId}
                    logoSize={35}
                    size={120}
                  />
                  :
                  <AsyncImage
                    placeholderColor={"transparent"}
                    style={styles.imageQr}
                    placeholderImage={localAssets.icDino}
                    source={{
                      uri: imageQr,
                      headers: {
                        Cookie: `hiperdino-auth = ${qrAccessToken}`,
                        hdauth: `${qrAccessToken}`
                      }
                    }}
                    callBackError={() => { this.setState({errorImage: true})}}
                    resizeMode={'contain'}
                  />
                }
              </View>
            </ImageBackground>
          </TouchableOpacity>

          <View style={styles.containerContentMiddleText}>
            <Text style={[Texts.textNormal, Texts.textColorPrimaryText, Texts.alignCenter]}>
              {strings('shopHome.infoQr')}
            </Text>
          </View>
        </View>

        {/* Right (Wallet) */}
        {/*<View style={styles.containerContentRight} >
          <TouchableOpacity onPress={this._onPressAddWallet}>
          <Text style={ [Texts.textSmall, Texts.textColorSecond, Texts.alignCenter, styles.textWallet] }>
          {strings('shopHome.addWallet')}
          </Text>
          </TouchableOpacity>
        </View>*/}
      </View>
    )
  }

  renderOptions () {
    const { shop, homaiConfig, walletEnabled, walletShowInAccount, } = this.props;
    const digitalTicketEnabled = getShopDigitalTicketEnabled(shop);
    const dinoTurnEnabled      = getShopDinoTurnEnabled(shop);
    const affluenceEnabled     = getHasAffluenceInfo(shop);
    const wifiEnabled          = getShopWifiEnabled(shop);

    const couponsEnable      = CouponsManager.getEnabled(homaiConfig);
    const walletActiveEnable = walletEnabled && walletShowInAccount;

    return(
      <View style={{flex: 0.45, marginHorizontal: Style.PADDING}}>
        <View style={styles.containerBottom}>
          <ShopHomeItem
            image={localAssets.icTicketDigital}
            message={strings('shopHome.digitalTicketMessage')}
            title={strings('shopHome.digitalTicketTitle')}
            enabled={digitalTicketEnabled}
            onPress={this._onPressDigitalTicket}
            showBorder={true}
          />

          <ShopHomeItem
            image={localAssets.icCoupon}
            message={strings('shopHome.coupon')}
            title={strings('shopHome.coupon')}
            enabled={couponsEnable }
            onPress={this._onPressCoupon}
            showBorder={false}
          />

          <ShopHomeItem
            image={localAssets.icCards}
            message={strings('shopHome.cardsHiperdino')}
            title={strings('shopHome.cardsHiperdino')}
            enabled={walletActiveEnable}
            onPress={this._onPressWallet}
            showBorder={false}
          />
        </View>
        <View style={[styles.containerBottom, {marginBottom: Style.PADDING}]}>
          <ShopHomeItem
            image={localAssets.icWifi}
            message={strings('shopHome.wifiMessage')}
            title={strings('shopHome.wifiTitle')}
            enabled={wifiEnabled} //wifiEnabled
            onPress={this._onPressWifi}
            showBorder={false}
          />

          <ShopHomeItem
            image={localAssets.icAffluence}
            message={strings('shopHome.capacityMessage')}
            title={strings('shopHome.capacityTitle')}
            enabled={affluenceEnabled}
            onPress={ this._onPressAffluence }
            showBorder={true}
          />
          <ShopHomeItem
            image={localAssets.icDinoTurno}
            message={strings('shopHome.dinoTurnoMessage')}
            title={strings('shopHome.dinoTurnoTitle')}
            enabled={dinoTurnEnabled}
            onPress={this._getCurrentPositionDinoTurn}
            showBorder={true}
          />
        </View>

      </View>

    )
  }

  /** PRIVATE METHODS **/
  _apiGetCustomerExtraInfo = async() => {
    await this.props.apiGetCustomerExtraInfo(this.props);
  };

  async _changeShop(shop) {
    this.props.setCurrentShop(shop);
    await this.props.setUserExtraInfoState({
      prop: 'x360StoreCode',
      value: shop.offline_store_code
    });
    this.props.apiPutCustomerExtraInfo({'x360StoreCode': shop.offline_store_code, hideAlert: true});
  };

  _handleAppStateChange = (nextAppState) => {
    if (nextAppState === 'active' && appState === 'background') {
      if (__DEV__) console.log("App background");
      if (__DEV__) console.log("nextAppState", nextAppState);
      if (Routing.currentScene() === Routing.shopHome) {
        this._getCurrentPositionChangeShop();
      } else {
        this.setState({ calculateCurrentPosition: true })
      }
    }
    appState = nextAppState;

  };

  _onPressChangeShop = () => {
    Routing.route(Routing.shopMap, {type: 'push', changeShop: true});
  };

  _onPressAddWallet = async () => {
    const { imagesBaseHost, imagesPaths, pkpassAccessToken, pkpassPaths, walletId } = this.props;
    const { pkpasses } = imagesPaths;
    const { users } = pkpassPaths;
    const wallet = getWallet(imagesBaseHost, pkpasses, users, walletId);

    const headers = {
      Cookie: `hiperdino-auth = ${pkpassAccessToken}`
    };

    await this.props.downloadWallet(wallet, headers);
  };

  _onPressCoupon= () => {
    const {hasUsedCoupons, showOnboardingCoupons} = this.props;
    let showOnboarding = false;

    if (showOnboardingCoupons || showOnboardingCoupons === undefined){
      showOnboarding = true;
    } else if (!hasUsedCoupons && this._compareDatesShowOnboarding()) {
      showOnboarding = true;
    }

    //Routing.route(Routing.myAccount, {type: 'replace'});
    if (showOnboarding){
      return Routing.route(Routing.onBoardingCoupons)
    }
    Routing.route(Routing.myAccountCoupons);
  };

  _onPressWallet = () => {
    //Routing.route(Routing.myAccount, {type: 'replace'});
    Routing.route(Routing.myAccountWallet);
  };

  _onPressAffluence = () => {
    Routing.route(Routing.fastPassAffluence, {type: 'push'});

  };

  _onPressDinoTurn = () => {
    const {userPosition} = this.state;
    const {shop, x360ShopPopupMeters, x360ShopPopupText2,} = this.props;


    const distanceShopMeters = getDistanceFromLatLonInKm(
      userPosition.latitude,
      userPosition.longitude,
      shop.latitude,
      shop.longitude
    ) * 1000;

    if (__DEV__)console.log("distanceShop", distanceShopMeters);
    if (__DEV__)console.log(" parseInt(x360ShopPopupMeters)",  parseInt(x360ShopPopupMeters));

    return Routing.route(Routing.dinoTurn, {type: 'push'});


  };

  _onPressDigitalTicket = () => {
    const { showOnboarding, onlyDigitalTicket } = this.props

    if (showOnboarding){
      return Routing.route(Routing.onBoardingDigitalTicket, {type: 'push'});
    }

    if (this._compareDates() && !onlyDigitalTicket){
      return Routing.route(Routing.sustainabilityConsent, {type: 'push'});
    }

    Routing.route(Routing.digitalTicket, {type: 'push'});
  };

  _compareDates = () => {
    const {onlyDigitalTicketTime, lastTimeSustainabilityConsent} = this.props

    if (onlyDigitalTicketTime === 0 || onlyDigitalTicketTime === null){
      return false
    }

    let lastDateUser = moment(lastTimeSustainabilityConsent, "DD-MM-YYYY");
    let diff = moment().diff(lastDateUser, 'days')

    return (diff > onlyDigitalTicketTime)
  }

  _compareDatesShowOnboarding = () => {
    const {homaiConfig, lastTimeCoupons} = this.props
    const onboardingRespawnTime = CouponsManager.getOnboardingRespawnTime(homaiConfig);

    if (onboardingRespawnTime === 0 || onboardingRespawnTime === null){
      return false
    }

    let lastDateUser = moment(lastTimeCoupons, "DD-MM-YYYY");
    let diff = moment().diff(lastDateUser, 'days');

    return (diff > onboardingRespawnTime)
  }

  _getCurrentPositionChangeShop = async() => {
    const { acceptLocation }  = this.props;

    if (acceptLocation) {
      await Geolocation.getCurrentPosition(
        (position) => {
          this.setState({
            region: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
            },
            userPosition: position.coords
          });
          setTimeout(() => {this._filterShop()}, 600);
        },
        () => {
          if (__DEV__)console.log("error al obtener la posicion - ChangeShop ");
          //DialogManager.singleAlert(strings('fastPass.cantGeolocation'));
        }
      );
    }



  };

  _getCurrentPositionDinoTurn = async() => {
    const { acceptLocation }  = this.props;

    if (!acceptLocation) {
      return Routing.route(Routing.lightBoxRGPD, {
        typeRGPD: LightBoxRGPD.LOCATION,
        callbackCancel: null,
        callbackSuccess: () => {
          this._setUserExtraInfoLocation()
          this._getDinoTurn()
        },
      });
    }
    this._getDinoTurn()
  };

  _getDinoTurn = async() => {
    await Geolocation.getCurrentPosition(
      (position) => {
        this.setState({
          region: {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          },
          userPosition: position.coords
        });
        this._onPressDinoTurn();
      },
      () => {
        DialogManager.singleAlert(strings('fastPass.cantGeolocation'));
      }
    );
  }

  async _filterShop() {
    const {userPosition} = this.state;
    await this.props.filterShop(userPosition, true, false);
    const { dataShopFilter, shop, x360ShopPopupText1 } = this.props;
    const data = getShopsX360(dataShopFilter);
    let textModal =  x360ShopPopupText1.replace(LinkLegalSeparator.START, data[0].name)

    if (__DEV__)console.log("tienda mas cercana", data[0]);
    if (!shop || data[0].id !== shop.id) {
      setTimeout(() =>{
          this._changeShop(data[0])
        },1000
      )
    }
  }

  _setUserExtraInfoLocation = async() => {
    await this.props.setUserExtraInfoLocation();
  };

  _onPressWifi = () => {
    Routing.route(Routing.wifi, {type: 'push'});
  };
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Color.greenBackground
  },
  containerBottom: {
    flex: 1,
    paddingTop: Style.PADDING_LESS5,
    flexDirection: 'row'
  },
  containerContent: {
    flex: 0.45,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerContentLeft: {
    flex: 0.20
  },
  containerContentMiddle: {
    flex: 1,
    alignItems:'center',
    justifyContent:'center',
    paddingTop: Style.PADDING,
    borderRadius: 10,
  },
  containerContentMiddleText: {
    width:'100%',
    alignItems:'center',
    justifyContent:'center',
    paddingTop: Style.PADDING_LESS5
  },
  containerContentRight: {
    flex: 0.2
  },
  containerTop: {
    flex: 0.115,
  },
  containerImageLeft: {
    flex: 0.43,
  },
  containerImageRight: {
    flex: 0.57,
    width: '100%',
    height: '100%',
    alignItems:'center',
    justifyContent:'center',
  },
  imageQr: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    height: '80%',
  },
  textButtonAddWallet: {
    textAlign: 'center',
    fontSize: 12,
    color: Color.second,
    paddingTop: Style.PADDING
  },
  textWallet: {
    paddingVertical: Style.PADDING
  }
});

const mapStateToProps = ({ AppReducer, BeaconsReducer, OnBoardingReducer, ShopReducer, ShopHomeReducer, UserReducer, UserExtraInfoReducer }) => {
  const {
    imagesPaths, imagesBaseHost, pkpassPaths, pkpassAccessToken, qrAccessToken, qrPaths,
    onlyDigitalTicketTime, x360ShopPopupMeters, x360ShopPopupText1, x360ShopPopupText2,
    homaiConfig, walletEnabled, walletShowInAccount, x360Config
  } = AppReducer;
  const { userIsLocalized } = BeaconsReducer;
  const { showOnboarding, lastTimeSustainabilityConsent, showOnboardingCoupons, lastTimeCoupons } = OnBoardingReducer;
  const { data, dataShopFilter } = ShopReducer;
  const { shop } = ShopHomeReducer;
  const { accessToken, storeCode } = UserReducer;
  const { qrId, walletId, x360StoreCode, onlyDigitalTicket, acceptLocation, hasUsedCoupons, unreadAlerts, offlineQrId  } = UserExtraInfoReducer;

  return {
    imagesPaths, imagesBaseHost, pkpassPaths, pkpassAccessToken, qrAccessToken, qrPaths,
    onlyDigitalTicketTime, x360ShopPopupMeters, x360ShopPopupText1, x360ShopPopupText2,
    homaiConfig, walletEnabled, walletShowInAccount, x360Config,
    userIsLocalized,
    showOnboarding, lastTimeSustainabilityConsent, showOnboardingCoupons, lastTimeCoupons,
    data, dataShopFilter,
    shop,
    accessToken, storeCode,
    qrId, walletId, x360StoreCode, onlyDigitalTicket, acceptLocation, hasUsedCoupons, unreadAlerts, offlineQrId
  };
};

const mapStateToPropsAction = {
  apiGetCustomerExtraInfo,
  apiPutCustomerExtraInfo,
  downloadWallet,
  filterShop,
  setCurrentShop,
  setUserExtraInfoState,
  setUserExtraInfoLocation
};

export default connect(mapStateToProps, mapStateToPropsAction)(ShopHomeContainer);
