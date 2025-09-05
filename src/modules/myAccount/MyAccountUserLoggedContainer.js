import React, { Component } from 'react';
import {
  FlatList,
  Image,
  Linking,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';
// import TouchID from 'react-native-touch-id';

// Actions
import { clearDataCart } from 'modules/cart/CartActions';
import { setCmsState } from 'modules/cms/CmsActions';
import { setUserLogout } from 'services/user/UserAction';

// Components
import HeaderList from '../categories/components/HeaderList';
import ItemMyHome from '../categories/components/ItemMyHome';

// Managers
import DialogManager from 'utils/managers/DialogManager';
import { createSocialMediaPressableLink } from '../categories/AtributeManager';

// Resources
import { getAsset, localAssets } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles/index';
import {
  CorporateInfoDrawer,
  CustomTitleById,
  CustomerServiceDrawer,
  OnlinePurchaseInfoDrawer,
  SocialMediaDrawer,
  UserDrawer,
  imageType,
  isMyDinitos,
} from './utils/';
import {
  OptionsDrawer,
  optionalConfigObject,
} from '../categories/AtributeCategories';
import Color from 'resources/values/Color';
import Routing from 'Routing';
import CouponsManager from './coupones/managers/CouponsManager';
import moment from 'moment';
import DeleteAccountManager from './deleteAccount/DeleteAccountManager';
import { DeliveryConditions } from '../../resources/assets/iconComponents';
import { UserArrayTypes } from './utils/DrawerArrayTypes';
import { getRGPDModalConfigTitle } from 'services/app/manager/AppManager';
import { RESULTS } from 'react-native-permissions';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';
import { SimpleLineIconsArray } from 'resources/assets/assets';

class MyAccountUserLoggedContainer extends Component {
  state = {
    assets: getAsset(),
    showUserInformation: true,
    showCorporateInformation: false,
    showOnlinePurchaseInformation: false,
    showCustomerService: false,
    showSocialMedia: false,
  };

  async componentDidMount() {
    try {
      const assets = await getAsset();
      this.setState({ assets });
      console.log('Assets loaded successfully:', Object.keys(assets));
    } catch (error) {
      console.error('Error loading assets:', error);
    }
  }

  render() {
    const {
      showUserInformation,
      showCorporateInformation,
      showOnlinePurchaseInformation,
      showCustomerService,
      showSocialMedia,
    } = this.state;
 
    const { footerSocialMedia, sectionEcoDino, deliveryTopbarConfig } =
      this.props;
    const socialMediaArray = createSocialMediaPressableLink(footerSocialMedia);

    return (
      <View style={styles.container}>
        {this._renderWelcome()}
        <ScrollView>
          {/* User Data */}
          <HeaderList
            icon={<SimpleLineIcons name="user" size={24} color={Color.gray} />}
            title={strings('placeholder.username')}
            showElements={showUserInformation}
            onPress={() => this._onPressTitle(OptionsDrawer.userInformation)}
          />
          {this._renderCorporateInformation(showUserInformation, UserDrawer)}

          {/* Online Shopping */}
          <HeaderList
            image={localAssets.icShopOnline}
            title={strings('title.onlineShopping')}
            showElements={showOnlinePurchaseInformation}
            onPress={() =>
              this._onPressTitle(OptionsDrawer.onlinePurchaseInformation)
            }
          />
          {this._renderCorporateInformation(
            showOnlinePurchaseInformation,
            OnlinePurchaseInfoDrawer,
          )}

          {/* Delivery conditions */}
          {deliveryTopbarConfig?.enabled && (
            <HeaderList
              icon={
                <DeliveryConditions
                  fill={Color.gray}
                  width={Style.ICON_SIZE}
                  height={Style.ICON_SIZE}
                  style={{
                    marginRight: Style.PADDING_LESS7,
                    marginLeft: -Style.PADDING_LESS3,
                  }}
                />
              }
              title={deliveryTopbarConfig?.text}
              showElements={false}
              onPress={() => {
                if (deliveryTopbarConfig?.cms) {
                  this.props.setCmsState({
                    prop: 'cmsSelect',
                    value: deliveryTopbarConfig?.cms,
                  });
                  Routing.route(Routing.cms);
                  return;
                }
              }}
              hasRightArrow={false}
            />
          )}

          {/* Our Stores */}
          <HeaderList
            icon={<SimpleLineIcons name="home" size={24} color={Color.gray} />}
            title={strings('title.ourShops')}
            showElements={false}
            onPress={() => this._onPressTitle(OptionsDrawer.ourStores)}
            hasRightArrow={false}
          />

          {/* Corporate Information */}
          <HeaderList
            icon={<SimpleLineIcons name="info" size={24} color={Color.gray} />}
            title={strings('title.corporateInformation')}
            showElements={showCorporateInformation}
            onPress={() =>
              this._onPressTitle(OptionsDrawer.corporateInformation)
            }
          />
          {this._renderCorporateInformation(
            showCorporateInformation,
            CorporateInfoDrawer,
          )}

          {/* Customer Service */}
          <HeaderList
            image={localAssets.icCall}
            title={strings('title.customerSupport')}
            showElements={showCustomerService}
            onPress={() => this._onPressTitle(OptionsDrawer.customerService)}
          />
          {this._renderCorporateInformation(
            showCustomerService,
            CustomerServiceDrawer,
          )}

          {/* Social Media */}
          <HeaderList
            icon={<SimpleLineIcons name="globe" size={24} color={Color.gray} />}
            // image={assets.globe}
            title={strings('drawer.followUsOn')}
            showElements={showSocialMedia}
            onPress={() => this._onPressTitle(OptionsDrawer.socialMedia)}
          />
          {this._renderCorporateInformation(
            showSocialMedia,
            footerSocialMedia?.length ? socialMediaArray : SocialMediaDrawer,
          )}

          {/* Sustainability */}
          {sectionEcoDino?.available && (
            <HeaderList
              image={localAssets.icSustainability}
              title={sectionEcoDino?.title || strings('title.sustainability')}
              showElements={false}
              onPress={() => Linking.openURL(sectionEcoDino?.url)}
              hasRightArrow={false}
            />
          )}

          <HeaderList
            icon={<SimpleLineIcons name="screen-smartphone" size={24} color={Color.gray} />}
            // image={assets['screen-smartphone']}
            title={strings('title.appVersion')}
            showElements={false}
            onPress={() => this._onPressTitle(OptionsDrawer.appVersion)}
            hasRightArrow={false}
          />

          {this._renderClose()}
        </ScrollView>
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _authenticate() {
    // return TouchID.authenticate('', optionalConfigObject)
    //   .then(() => {
    //     if (__DEV__) {
    //       console.log('TouchID - Success: Authenticated!!');
    //     }
    //     Routing.route(Routing.paymentData);
    //   })
    //   .catch(error => {
    //     if (__DEV__) {
    //       console.log('TouchID - Error: Not Authenticated!!');
    //     }
    //   });
  }

  _clickHandler() {
    // TouchID.isSupported()
    //   .then(this._authenticate())
    //   .catch(error => {
    //     if (__DEV__) {
    //       console.log('TouchID - Error: Not Supported!!');
    //     }
    //     Routing.route(Routing.paymentData);
    //   });
  }

  _onClickOption = item => {
    const { accessToken } = this.props;

    const addAnniversaryTitle =
      item.id === 12 && item.title === strings('scratchesList.title');

    if (item.id === -1) {
      return;
    }

    if (item.pageCms) {
      this.props.setCmsState({ prop: 'cmsSelect', value: item.pageCms });
      return item.onPress();
    }

    if (!item.secured) {
      if (addAnniversaryTitle) {
        return item.onPress(this.props.anniversaryTitle);
      }
      return item.onPress();
    }

    // User logged
    if (accessToken && accessToken.length > 0) {
      if (item.id === 7 && item.title === strings('title.myCoupons')) {
        const { hasUsedCoupons, showOnboardingCoupons } = this.props;
        let showOnboarding = false;

        if (showOnboardingCoupons || showOnboardingCoupons === undefined) {
          showOnboarding = true;
        } else if (!hasUsedCoupons && this._compareDatesShowOnboarding()) {
          showOnboarding = true;
        }

        return item.onPress(showOnboarding);
      }

      if (addAnniversaryTitle) {
        return item.onPress(this.props.anniversaryTitle);
      }
      return item.onPress();
    }

    // User not logged -> Open Login view
    return Routing.route(Routing.authScene, { closeAfterSuccess: true });
  };

  _onPressLogout = () => {
    DialogManager.singleAlertTwoButtons(
      strings('logout.title'),
      strings('logout.message'),
      strings('button.cancel'),
      strings('button.accept'),
      () => {},
      () => {
        this.props.setUserLogout();
      },
    );
  };

  _onPressItem = item => {
    if (item.pageCms) {
      this.props.setCmsState({ prop: 'cmsSelect', value: item.pageCms });
    }

    return item.onPress();
  };

  _onPressTitle = value => {
    if (value === OptionsDrawer.userInformation) {
      this.setState({
        showUserInformation: !this.state.showUserInformation,
        showCorporateInformation: false,
        showOnlinePurchaseInformation: false,
        showCustomerService: false,
        showSocialMedia: false,
      });
    }
    if (value === OptionsDrawer.onlinePurchaseInformation) {
      this.setState({
        showUserInformation: false,
        showOnlinePurchaseInformation:
          !this.state.showOnlinePurchaseInformation,
        showCorporateInformation: false,
        showCustomerService: false,
        showSocialMedia: false,
      });
    }
    if (value === OptionsDrawer.corporateInformation) {
      this.setState({
        showUserInformation: false,
        showOnlinePurchaseInformation: false,
        showCorporateInformation: !this.state.showCorporateInformation,
        showCustomerService: false,
        showSocialMedia: false,
      });
    }
    if (value === OptionsDrawer.customerService) {
      this.setState({
        showUserInformation: false,
        showCorporateInformation: false,
        showOnlinePurchaseInformation: false,
        showCustomerService: !this.state.showCustomerService,
        showSocialMedia: false,
      });
    }
    if (value === OptionsDrawer.socialMedia) {
      this.setState({
        showUserInformation: false,
        showCorporateInformation: false,
        showHeaderMyAccount: false,
        showOnlinePurchaseInformation: false,
        showCustomerService: false,
        showSocialMedia: !this.state.showSocialMedia,
      });
    }

    if (value === OptionsDrawer.ourStores) {
      Routing.route(Routing.shop);
    }

    if (value === OptionsDrawer.appVersion) {
      Routing.route(Routing.appVersion);
    }
  };

  _renderClose() {
    const { assets } = this.state;
    const { accessToken } = this.props;

    if (accessToken && accessToken.length > 0) {
      return (
        <View>
          <TouchableOpacity
            style={styles.containerLogout}
            onPress={() => this._onPressLogout()}>
            <SimpleLineIcons name="close" size={24} color="black" />
            {/* // <Image source={assets.close} style={styles.imageLogout} /> */}
            <Text style={Texts.textTitle}> {strings('button.logout')}</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return <View style={{ height: Style.PADDING }} />;
  }

  _renderCorporateInformation(show, data) {
    const {
      accessToken,
      walletEnabled,
      walletShowInAccount,
      alertConfig,
      homaiConfig,
      unreadAlerts,
      //removeCustomer,
      securityConfig,
      isAnniversaryActive,
      anniversaryTitle,
      dinitosAccumulatedEnabled,
      dinitosAccumTitle,
      dinitosAccumIcon,
      rgpdInfo,
      iosStatusTracking,
    } = this.props;

    if (show) {
      return (
        <FlatList
          contentContainerStyle={[
            styles.containerFlatList,
            { justifyContent: 'center' },
          ]}
          data={data}
          removeClippedSubviews={false}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => {
            const isWalletActiveInMyAccount =
              walletEnabled && walletShowInAccount;

            if (
              item.id === 5 &&
              item.title === strings('title.myCardsHiperDino')
            ) {
              if (!isWalletActiveInMyAccount) {
                return <View />;
              }
            }
            if (item.id === 6 && item.title === strings('title.dinoBPPlan')) {
              if (isWalletActiveInMyAccount) {
                return <View />;
              }
            }

            if (item.id === 7 && item.title === strings('title.myCoupons')) {
              const couponsIsActive = CouponsManager.getEnabled(homaiConfig);
              if (!couponsIsActive) {
                return <View />;
              }
            }

            if (item.id === 8 && item.title === strings('title.myAlerts')) {
              const alertIsActive = CouponsManager.getEnabled(alertConfig);
              if (!alertIsActive) {
                return <View />;
              }
            }

            // if (
            //   item.id === 10 &&
            //   item.title === strings('title.deleteAccount')
            // ) {
            //   const removeCustomerEnabled =
            //     DeleteAccountManager.getEnabled(removeCustomer);
            //   if (
            //     !removeCustomerEnabled ||
            //     (!accessToken && accessToken.length === 0)
            //   ) {
            //     return <View />;
            //   }
            // }

            if (item.id === 11 && item.title === strings('title.security')) {
              const removeCustomerEnabled =
                DeleteAccountManager.getSecurityMenuEnable(securityConfig);
              if (
                !removeCustomerEnabled ||
                (!accessToken && accessToken.length === 0)
              ) {
                return <View />;
              }
            }
            if (
              item.id === 12 &&
              item.title === strings('scratchesList.title')
            ) {
              if (!isAnniversaryActive) {
                return <View />;
              }
            }

            if (item.id === 13 && item.title === strings('title.myDinitos')) {
              if (!dinitosAccumulatedEnabled) {
                return <View />;
              }
            }

            if (
              item.id === 4 &&
              item.title === strings('label.deviceIdentifiersNotice')
            ) {
              item.title = getRGPDModalConfigTitle(rgpdInfo);
              if (iosStatusTracking !== RESULTS.GRANTED) {
                return <></>;
              }
            }

            const isIconItem = SimpleLineIconsArray.includes(item.image);

            console.log(item.image, '---1', dinitosAccumIcon, (isMyDinitos(item) && dinitosAccumIcon) || item?.hasUrlImage)

            return (
              <ItemMyHome
                title={CustomTitleById({
                  anniversaryTitle,
                  myDinitosTitle: dinitosAccumTitle,
                  item,
                })}
                isUrlImage={
                  (isMyDinitos(item) && dinitosAccumIcon) || item?.hasUrlImage
                }
                onPress={() => this._onClickOption(item)}
                image={
                  isMyDinitos(item) && dinitosAccumIcon
                    ? dinitosAccumIcon
                    : imageType({ item, assets: this.state.assets })
                }
                icon={
                  isIconItem ? <SimpleLineIcons name={item.image} size={24} color={Color.gray} /> : null
                }
                unreadAlerts={unreadAlerts}
                // onPress={() => this._onPressItem(item)}
              />
            );
          }}
        />
        // ListEmptyComponent={!isLoading && this._renderEmptyList}
      );
    }
    return <View />;
  }

  _renderItem = item => {
    const { assets } = this.state;
    return (
      <HeaderList
        title={item.title}
        image={this._selectAssets(item.image)}
        showElements={true}
        imageArrowRight={assets['arrow-up']}
        onPress={() => this._onClickOption(item)}
      />
    );
  };

  _renderWelcome() {
    const { name } = this.props;
    return (
      <View style={{ padding: Style.PADDING }}>
        <Text style={[Texts.titleBig, Texts.textColorBlack]}>
          {' '}
          {name
            ? strings('title.welcomeUser', {
                name: name[0].toUpperCase() + name.slice(1).toLowerCase(),
              })
            : strings('title.welcome')}
        </Text>
      </View>
    );
  }

  _selectAssets(name) {
    return this.state.assets[name];
  }

  _compareDatesShowOnboarding = () => {
    const { homaiConfig, lastTimeCoupons } = this.props;
    const onboardingRespawnTime =
      CouponsManager.getOnboardingRespawnTime(homaiConfig);

    if (onboardingRespawnTime === 0 || onboardingRespawnTime === null) {
      return false;
    }

    let lastDateUser = moment(lastTimeCoupons, 'DD-MM-YYYY');
    let diff = moment().diff(lastDateUser, 'days');

    return diff > onboardingRespawnTime;
  };
}

const itemHeight = 40;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  buttonLogout: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Style.PADDING,
  },
  container: {
    flex: 1,
    backgroundColor: Color.graySoft,
  },
  containerLogout: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING,
  },
  image: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.primaryText,
  },
  imageLogout: {
    marginBottom: Style.PADDING_LESS5,
    width: iconSize,
    height: iconSize,
    tintColor: Color.primaryText,
  },
  itemContainerButton: {
    flex: 0.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemContainerFooter: {
    // height: 100
    paddingTop: Style.PADDING,
  },
  itemContainer: {
    flex: 1,
    height: itemHeight,
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    marginBottom: Style.PADDING,
    marginLeft: Style.PADDING3,
  },
  text: {
    fontSize: Style.FONT_SIZE,
    fontWeight: 'normal',
  },
  textButton: {
    color: Color.primaryText,
    fontWeight: 'bold',
  },
  textDesc: {
    color: Color.gray,
  },
  title: {
    color: Color.primaryText,
    fontSize: Style.FONT_SIZE_SMALL,
    fontWeight: '500',
    marginLeft: Style.PADDING_LESS8,
  },
});

const mapStateToProps = ({
  AppReducer,
  AccessDataReducer,
  OnBoardingReducer,
  UserReducer,
  UserExtraInfoReducer,
  ConsentModeReducer,
}) => {
  const {
    alertConfig,
    homaiConfig,
    walletEnabled,
    walletShowInAccount,
    //removeCustomer,
    securityConfig,
    anniversary2020: { is_active, title },
    footerSocialMedia,
    sectionEcoDino,
    deliveryTopbarConfig,
    textDinitosHistory,
    dinitosAccumulatedEnabled,
    rgpdInfo,
  } = AppReducer;
  const { name } = AccessDataReducer;
  const { showOnboardingCoupons, lastTimeCoupons } = OnBoardingReducer;
  const { accessToken } = UserReducer;
  const { hasUsedCoupons, unreadAlerts } = UserExtraInfoReducer;
  const { iosStatusTracking } = ConsentModeReducer;

  return {
    accessToken,
    alertConfig,
    anniversaryTitle: title,
    footerSocialMedia,
    hasUsedCoupons,
    homaiConfig,
    isAnniversaryActive: is_active,
    iosStatusTracking,
    lastTimeCoupons,
    name,
    securityConfig,
    showOnboardingCoupons,
    unreadAlerts,
    walletShowInAccount,
    walletEnabled,
    sectionEcoDino,
    deliveryTopbarConfig,
    dinitosAccumTitle: textDinitosHistory?.text_link_sidebar,
    dinitosAccumIcon: textDinitosHistory?.icon_sidebar,
    dinitosAccumulatedEnabled,
    rgpdInfo,
  };
};

const mapStateToPropsAction = {
  clearDataCart,
  setUserLogout,
  setCmsState,
};

export default connect(
  mapStateToProps,
  mapStateToPropsAction,
)(MyAccountUserLoggedContainer);
