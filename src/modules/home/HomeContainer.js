import React, { Component } from 'react';
import {
  FlatList,
  Image,
  ImageBackground,
  Linking,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  apiGetCart,
  getCartItems,
  getCartQuantity,
  getMinOrderQty,
  quantityDecrease,
  quantityIncrease,
  removeProducts,
} from 'modules/cart/CartActions';
import { openAddToLists } from 'modules/myAccount/lists/ListsActions';
import {
  clearDataProduct,
  getAtributes,
  getDinitos,
  getHasDinitos,
  getProductHasOptions,
  getProductMainImage,
  getProductMeasureUnit,
  getProductName,
  getProductPrice,
  getProductPriceSpecial,
  getProductShowUnit,
  getPromotion,
  setProductInfo,
} from 'modules/product/ProductActions';
import { apiGetMyScheduleReservation } from 'modules/scheduleReservation/ScheduleReservationAction';
import { apiGetShop } from 'modules/shop/ShopActions';
import { apiGetCustomerExtraInfo } from 'services/userExtraInfo/UserExtraInfoActions';
import { setDataApp } from '../../services/app/AppActions';
import { apiGetCategories } from '../categories/CategoriesActions';
import { apiGetFastPassBook } from '../fastPass/actions/FastPassActions';
import { getFiltersCategoriesBanner } from '../filters/FiltersAction';
import { addToCartFromList } from '../productsList/actions/ProductsListActions';
import { setShowView } from '../trackingDelivery/TrackingDeliveryActions';
import { apiGetHome, setHomeDataState } from './HomeActions';

// Components
import { AsyncImage, NoData } from 'components';
import NavBarMain from '../navigation/NavBarMain';

// Managers

// Resources
import { getAsset } from 'resources/assets/assets';
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles';
import { getProductInCart, getProductTags } from '../filters/ManagerFilter';
import { ListType } from '../myAccount/lists/managers/ListsTypes';
import ElementProductList from '../productsList/components/ElementProductList';

import Color from 'resources/values/Color';
import Routing from 'Routing';
import { localAssets } from '../../resources/assets/assets';
import Analytics from '../../services/analytics/Analytics';
import HomeManager, { BannerType } from './HomeManager';

// Services
import {
  beaconScan,
  calculateDiffTimeUserLocalizated,
} from 'services/beacons/BeaconsActions';
import DialogManager from '../../utils/managers/DialogManager';
import { clearDataAnniversary } from '../anniversary/AnniversaryActions';
import AnniversaryManager from '../anniversary/AnniversaryManager';
import { checkBlackFriday } from '../blackFriday/BlackFridayActions';

// Types
import { LightBoxRGPD } from 'modules/lightBox/LightBoxTypes';
import QRCode from 'react-native-qrcode-svg';
import { getQrImage, getQrLabel } from '../../services/app/manager/AppManager';
import { apiGetSopladeraCheck } from '../../services/sopladera/SopladeraAction';
import { setUserDataProps } from '../../services/user/UserAction';
import { checkShowModalPolitics } from '../../services/userExtraInfo/UserExtraInfoActions';
import { apiGetTaquilla } from '../checkout/CheckoutAction';
import { apiGetCustomerModalAlerts } from '../modalAlerts/ModalAlertsActions';
import ModalAlertsHomeContainer from '../modalAlerts/ModalAlertsHomeContainer';
import { addPopupLogin } from '../popupLogin/PopupLoginActions';
import PopupLoginManager from '../popupLogin/PopupLoginManager';
import { getCodeQr } from '../shopHome/ShopHomeActions';

const HomeType = {
  BANNER: 'banner',
  QR_USER: 'qr_user',
  RECOMMENDED: 'recommended',
};

// TODO BEACONS
/*
BackgroundTask.define(async () => {
  if (__DEV__) console.log('-Inicio background!!');

  this.setTimeout(() => {
    if (__DEV__) console.log('-End background!!');
    BackgroundTask.finish()
  }, 5000);},
);
*/

class HomeContainer extends Component {
  state = {
    assets: getAsset(),
    errorImage: false,
  };

  async checkStatus() {
    //const status = await BackgroundTask.statusAsync();
    //if (__DEV__) console.log('BackgroundTask is available', status.available)
  }

  async componentDidMount() {
    const { loadApiHomes, userShownModal } = this.props;
    this.props.setShowView();

    this._setDataApp('appIsReady', true);
    if (typeof loadApiHomes !== 'undefined' && loadApiHomes === false) {
      this.props.setHomeDataState({ prop: 'loadApiHomes', value: true });
      console.log('Not load any api call again!!');
      return;
    }

    // Load assets first
    try {
      const assets = await getAsset();
      this.setState({ assets });
      console.log('Home assets loaded successfully:', Object.keys(assets));
    } catch (error) {
      console.error('Error loading home assets:', error);
    }

    // Добавляю логи для диагностики
    console.log('=== HOME COMPONENT DEBUG ===');
    console.log('storeCode:', this.props.storeCode);
    console.log('accessToken:', this.props.accessToken);
    console.log('postalCode:', this.props.postalCode);

    this._apiGetCustomerModalAlerts();
    this._checkAddPopupLogin();
    this._apiGetHomes();
    this._apiGetCategories();
    this._apiGetCart();
    this._apiGetSchedule();
    this._apiGetShop();
    this._apiGetTaquilla();
    this._apiGetFastPassBook();
    this._apiGetSopladeraCheck(false);
    this._calculateDiffTimeUserLocalizated();

    if (!userShownModal) {
      console.log('=== SHOWING CONSENT MODE MODAL ===');
      const callbackSuccess = () => {
        console.log('=== CONSENT MODE CALLBACK SUCCESS CALLED ===');
        console.log('This callback is empty - no action taken');
      };
      console.log('callbackSuccess function:', callbackSuccess);
      console.log('callbackSuccess type:', typeof callbackSuccess);
      
      Routing.route(Routing.lightBoxConsentMode, {
        typeRGPD: LightBoxRGPD.ACCEPT_POLITICS,
        callbackCancel: () => {
          Routing.pop();
          Routing.pop();
        },
        callbackSuccess: callbackSuccess,
      });
    }

    // TODO BEACONS
    /*
    Platform.OS === 'ios' ? this._configBluetoothIos() : this._configBluetoothAndroid();

    BackgroundTask.schedule({
      period: 900, // Aim to run every 15 mins - more conservative on battery
    });

    BackgroundFetch.configure({
      minimumFetchInterval: 15,     // <-- minutes (15 is minimum allowed)
      // Android options
      forceAlarmManager: false,     // <-- Set true to bypass JobScheduler.
      stopOnTerminate: false,
      startOnBoot: true,
      requiredNetworkType: BackgroundFetch.NETWORK_TYPE_NONE, // Default
      requiresCharging: false,      // Default
      requiresDeviceIdle: false,    // Default
      requiresBatteryNotLow: false, // Default
      requiresStorageNotLow: false  // Default
    }, async (taskId) => {
      if (__DEV__) console.log('-Start background!!');

        this.setTimeout(() => {
          if (__DEV__) console.log('-End background!!');
          BackgroundFetch.finish(taskId);
        }, 5000);

    }, (error) => {
      console.log("FALLO");
    });

    this.checkStatus();
    */
  }

  render() {
    return (
      <View style={styles.container}>
        <NavBarMain 
          blackFridayStore={this.props.blackFridayStore}
          sopladeraPostcode={this.props.sopladeraPostcode}
          accessToken={this.props.accessToken}
          postalCode={this.props.postalCode}
        />
        <ModalAlertsHomeContainer />
        {this.renderFlatList()}
        {/*this.renderAlertDinoTurn()*/}
        {this.renderButtonCardHiperdino()}
      </View>
    );
  }

  renderButtonCardHiperdino() {
    const { x360Config } = this.props;

    const qrLabel = getQrLabel(x360Config);

    return (
      <View style={styles.containerQr}>
        <TouchableOpacity
          style={styles.containerButtonQr}
          onPress={() => {
            this._onPressButton();
          }}>
          <Image
            style={styles.imageQr}
            source={localAssets.icQr}
            resizeMode={'contain'}
          />
          <Text
            style={[
              Texts.textNormal,
              Texts.textColorPrimary,
              {
                fontWeight: '600',
                paddingLeft: Style.PADDING_LESS5,
                paddingRight: Style.PADDING_LESS5,
              },
            ]}>
            {qrLabel ? qrLabel : strings('home.myCardHiperdino')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderAlertDinoTurn() {
    return (
      <View style={styles.containerDinoTurn}>
        <TouchableOpacity
          style={styles.containerButtonDinoTurn}
          onPress={() => {
            this._onPressButtonDinoTurn();
          }}>
          <Image
            style={styles.imageFish}
            source={localAssets.icFish}
            resizeMode={'contain'}
          />
          <Text
            style={[
              Texts.title,
              Texts.textColorWhite,
              {
                fontWeight: '600',
                paddingLeft: Style.PADDING,
                paddingRight: Style.PADDING,
                marginBottom: 0,
              },
            ]}>
            {strings('home.alertDinoTurn')}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  renderCodeQrAndWallet() {
    const {
      accessToken,
      imagesBaseHost,
      imagesPaths,
      qrAccessToken,
      qrPaths,
      qrId,
      offlineQrId,
      x360Config,
    } = this.props;
    const { errorImage } = this.state;
    const { qr } = imagesPaths;
    const { users } = qrPaths;
    const imageQr = getCodeQr(imagesBaseHost, qr, users, qrId);

    const qrImage = getQrImage(x360Config);

    if (accessToken && accessToken.length > 0) {
      return (
        <View style={[styles.containerContent]}>
          <View style={styles.containerContentMiddle}>
            <TouchableOpacity
              onPress={() =>
                Routing.route(Routing.lightBoxQrCode, {
                  placeholderImage: localAssets.icDino,
                  imageQr,
                  qrAccessToken,
                  offlineQrId,
                })
              }
              style={styles.containerContentMiddle}>
              <ImageBackground
                style={{ flex: 1, flexDirection: 'row', borderRadius: 0 }}
                source={
                  qrImage
                    ? { uri: imagesBaseHost + qrImage }
                    : localAssets.imgCartQr
                }
                resizeMode={'contain'}>
                <View style={[styles.containerImageLeft]} />

                {/* QR */}
                <View style={styles.containerImageRight}>
                  {errorImage && offlineQrId ? (
                    <QRCode value={offlineQrId} logoSize={40} size={130} />
                  ) : (
                    <AsyncImage
                      placeholderColor={'transparent'}
                      style={styles.imageQr2}
                      placeholderImage={localAssets.icDino}
                      source={{
                        uri: imageQr,
                        headers: {
                          Cookie: `hiperdino-auth = ${qrAccessToken}`,
                          hdauth: `${qrAccessToken}`,
                        },
                      }}
                      callBackError={() => {
                        this.setState({ errorImage: true });
                      }}
                      resizeMode={'contain'}
                    />
                  )}
                </View>
              </ImageBackground>
            </TouchableOpacity>
          </View>
        </View>
      );
    }

    return <></>;
  }

  renderFlatList() {
    const { data, categoriesData, isLoading } = this.props;
    
    // Добавляю логи для диагностики
    console.log('=== RENDER FLAT LIST DEBUG ===');
    console.log('data length:', data ? data.length : 'undefined');
    console.log('categoriesData length:', categoriesData ? categoriesData.length : 'undefined');
    console.log('isLoading:', isLoading);
    console.log('data sample:', data ? data.slice(0, 2) : 'undefined');
    console.log('categoriesData sample:', categoriesData ? categoriesData.slice(0, 2) : 'undefined');
    
    // Use categories data if home data is empty
    const displayData = data && data.length > 0 ? data : categoriesData;
    
    console.log('displayData length:', displayData ? displayData.length : 'undefined');
    
    return (
      <FlatList
        contentContainerStyle={{ paddingBottom: Style.PADDING_LESS5 }}
        data={displayData}
        refreshing={isLoading}
        //ListHeaderComponent={this.renderCodeQrAndWallet()}
        onRefresh={this._onFlatListRefresh}
        removeClippedSubviews={true}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => this._renderItem(item, index)}
        ListEmptyComponent={!isLoading && this._renderEmptyList}
      />
    );
  }

  /** PRIVATE METHODS **/
  _apiGetCategories = async () => {
    console.log('=== API GET CATEGORIES DEBUG ===');
    console.log('Calling apiGetCategories with props:', {
      storeCode: this.props.storeCode,
      accessToken: this.props.accessToken,
      postalCode: this.props.postalCode
    });
    
    this.props.apiGetCategories(this.props);
  };

  _apiGetCart = () => {
    const { accessToken } = this.props;
    accessToken && this.props.apiGetCart(this.props);
  };

  _apiGetCustomerExtraInfo = () => {
    this.props.apiGetCustomerExtraInfo(this.props);
  };

  _apiGetFastPassBook = async () => {
    const { accessToken } = this.props;
    if (accessToken && accessToken.length > 0) {
      this.props.apiGetFastPassBook(this.props, true);
    }
  };

  _apiGetHomes = async () => {
    this.props.apiGetHome(this.props);
  };

  _apiGetSchedule = async () => {
    const { accessToken } = this.props;
    if (accessToken && accessToken.length > 0) {
      this.props.apiGetMyScheduleReservation(this.props);
    }
  };

  _apiGetCustomerModalAlerts = async () => {
    const { accessToken } = this.props;
    if (accessToken && accessToken.length > 0) {
      this.props.apiGetCustomerModalAlerts(this.props);
    }
  };

  _apiGetShop = async () => {
    this.props.apiGetShop(this.props);
  };

  _apiGetTaquilla = async () => {
    this.props.apiGetTaquilla(this.props);
  };

  _apiGetSopladeraCheck = async value => {
    this.props.apiGetSopladeraCheck({ showAlert: value });
  };

  _calculateDiffTimeUserLocalizated = async () => {
    await this.props.calculateDiffTimeUserLocalizated();
  };

  _checkAddPopupLogin = async () => {
    const { popupConfig, accessToken, email } = this.props;

    if (
      PopupLoginManager.getEnabled(popupConfig) &&
      accessToken &&
      accessToken.length > 0
    ) {
      this.props.addPopupLogin(email);
    }
  };

  // TODO BEACONS
  /*
  _checkExtraInfoBeacons = () => {
    this._initializeBeacons();
  };
  */

  _clearDataProduct = () => {
    this.props.clearDataProduct();
  };

  // TODO BEACONS
  /*  async _configBluetoothAndroid(){
    const {IBEACON, setBeaconRegions} = Kontakt;

    await Permission.getPermissionLocation(
      (status, permission) => {
        console.log("Error: Permission - ", permission, " | Bluetooth status: ", status);
      },
      (status, permission) => {
        console.log("Success: Permission - ", permission, " | Bluetooth status: ", status);
      }
    );

    await DeviceEventEmitter.addListener(
      'beaconsDidUpdate',
      ({ beacons, region }) => {
        //console.log('beaconsDidUpdate', beacons, region);
        this.props.beaconScan(beacons);
      },
    );

    startRangingBeacons();
  };*/

  /*  _configBluetoothIos(){
    const kontaktEmitter = new NativeEventEmitter(KontaktModule);

    kontaktEmitter.addListener(
      'didRangeBeacons',
      ({ beacons: rangedBeacons }) => {
        //console.log('rangedBeacons', rangedBeacons);
        this.props.beaconScan(rangedBeacons);
      }
    );

    startRangingBeacons();
  };

  _initializeBeacons = () => {
    Platform.OS === 'ios' ? this._configBluetoothIos() : this._configBluetoothAndroid();
    BackgroundTask.schedule({
      period: 900, // Aim to run every 15 mins - more conservative on battery
    });
    this.checkStatus();
  };*/

  _setDataApp = (props, value) => {
    this.props.setDataApp({ prop: props, value: value });
  };

  _onFlatListRefresh = async () => {
    this._apiGetHomes();
  };

  _onPressAddToCart = item => {
    this.props.addToCartFromList(item);
  };

  _onPressAddToLists = item => {
    this.props.openAddToLists(ListType.LISTS_USER, item);
  };

  _onPressBanner = async (
    bannerType,
    bannerTitle,
    bannerValue,
    bannerCategories,
    bannerIncludeFilters,
    bannerCategoriesFilters,
  ) => {
    if (!bannerType && !bannerValue) {
      return;
    }

    await Analytics.AnalyticsEventHomeBannerClick(
      bannerTitle,
      bannerCategories,
      bannerType,
      bannerValue,
      this.props.storeCode,
    );

    const { postalCode } = this.props;

    switch (bannerType) {
      case BannerType.BANNER:
        Linking.openURL(bannerValue);
        break;

      case BannerType.BANNER_CATEGORY:
        this.props.getFiltersCategoriesBanner(
          bannerCategories,
          bannerIncludeFilters,
          bannerCategoriesFilters,
        );

        if (!postalCode) {
          return Routing.route(Routing.postalCode, {
            showLoginButton: false,
            onSelectDeliveryZoneEnd: () => {
              Routing.pop();
              Routing.route(Routing.productsLists, {
                idCategory: bannerValue,
                title: bannerTitle,
                previousScene: 'Home',
                bannerIncludeFilters: bannerIncludeFilters,
                bannerCategoriesFilters: bannerCategoriesFilters,
              });
            },
          });
        }

        Routing.route(Routing.productsLists, {
          idCategory: bannerValue,
          title: bannerTitle,
          previousScene: 'Home',
          bannerIncludeFilters: bannerIncludeFilters,
          bannerCategoriesFilters: bannerCategoriesFilters,
        });
        break;

      case BannerType.BANNER_PRODUCT:
        this._clearDataProduct();

        if (!postalCode) {
          return Routing.route(Routing.postalCode, {
            showLoginButton: false,
            onSelectDeliveryZoneEnd: () => {
              Routing.pop();
              Routing.route(Routing.productDetail, { product_id: bannerValue });
            },
          });
        }

        Routing.route(Routing.productDetail, { product_id: bannerValue });
        break;

      case BannerType.BANNER_SECTION:
        Routing.route(Routing.recipes);
        break;

      case BannerType.BANNER_SPONSORED:
        Routing.route(Routing.sponsored);
        break;

      case BannerType.BANNER_SHOP:
        Routing.route(Routing.shop, { type: 'replace' });
        break;

      case BannerType.BANNER_SOPLADERA:
        this._apiGetSopladeraCheck(true);
        break;

      case BannerType.BANNER_ANNIVERSARY:
        const { anniversary2020 } = this.props;

        if (AnniversaryManager.getActive(anniversary2020)) {
          this.props.clearDataAnniversary();
          return Routing.route(Routing.anniversaryContainer, {
            title: anniversary2020.title,
          });
        }
        DialogManager.singleAlert(this.props.outOfAnniversaryMessage);
        break;

      case BannerType.BANNER_BLACK_FRIDAY:
        this.props.checkBlackFriday();
        break;
    }
  };

  _onPressButton() {
    const { accessToken } = this.props;

    if (accessToken?.length) {
      return Routing.route(Routing.shopHome, { type: 'replace' });
    }

    Routing.route(Routing.authScene, { openShopHome: true });
  }

  _onPressButtonDinoTurn() {
    const { accessToken } = this.props;

    if (accessToken && accessToken.length > 0) {
      Routing.route(Routing.shopHome, { type: 'replace' });
      return Routing.route(Routing.dinoTurn);
    }

    Routing.route(Routing.authScene, { openShopHome: true });
  }

  _onPressQuantityDecrease = item => {
    this.props.quantityDecrease(item);
  };

  _onPressQuantityIncrease = item => {
    this.props.quantityIncrease(item);
  };

  _onPressProductDetail = item => {
    this.props.setProductInfo(item);
    Routing.route(Routing.productDetail);
  };

  _onPressRemoveProducts = data => {
    this.props.removeProducts(data);
  };

  _renderEmptyList = () => {
    const { data, categoriesData, isLoading } = this.props;
    
    // If we're still loading, don't show empty state
    if (isLoading) {
      return null;
    }
    
    // If we have categories but no home data, show categories message
    if (categoriesData && categoriesData.length > 0) {
      return (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Cargando categorías...</Text>
        </View>
      );
    }
    
    // Default empty state
    return (
      <NoData textStyle={[Texts.textNormal, Texts.alignCenter]}>
        {strings('home.emptyList')}
      </NoData>
    );
  };

  _renderItem = (item, index) => {
    // If we're showing categories data, render them as category items
    if (this.props.data && this.props.data.length === 0 && this.props.categoriesData && this.props.categoriesData.length > 0) {
      return this._renderCategoryItem(item, index);
    }
    
    // Banner
    if (item.block_type === HomeType.BANNER) {
      return this._renderItemBanner(item, index);
    }

    if (item.block_type === HomeType.QR_USER) {
      return this.renderCodeQrAndWallet();
    }

    if (item.block_type === HomeType.RECOMMENDED) {
      return (
        <FlatList
          //ref={(ref) => { this.flatListRef = ref; }}
          extraData={this.props}
          data={item.block_data.recommended}
          numColumns={2}
          ListHeaderComponent={() =>
            this._renderTitleProductList(item.description)
          }
          //refreshing={isLoading}
          keyExtractor={(item, index) => index.toString()}
          //onRefresh={() => this._onFlatListRefresh()}
          renderItem={({ item }) => this._renderItemProductList(item, index)}
          //ListEmptyComponent={!isLoading && this._emptyList}
        />
      );
    }
  };

  _renderCategoryItem = (item, index) => {
    const { imagesBaseHost } = this.props;
    const { categories } = this.props.imagesPaths;
    const imageUrl = item.image || item.banner;
    
    // Debug logs for image URL construction
    console.log('=== RENDER CATEGORY ITEM DEBUG ===');
    console.log('item:', item);
    console.log('imagesBaseHost:', imagesBaseHost);
    console.log('imagesPaths.categories:', categories);
    console.log('imageUrl (image || banner):', imageUrl);
    console.log('Final URL:', `${imagesBaseHost}${categories}${imageUrl}`);
    
    return (
      <TouchableOpacity
        style={styles.containerItem}
        onPress={() => this._onPressCategory(item)}>
        <AsyncImage
          source={{ uri: `${imagesBaseHost}${categories}${imageUrl}` }}
          resizeMode={'contain'}
          style={styles.image}
        />
        <Text style={styles.categoryTitle}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  _onPressCategory = (category) => {
    // Navigate to products list for this category
    Routing.route(Routing.productsLists, { 
      idCategory: category.category_id, 
      banner: category.banner, 
      image: category.image, 
      title: category.name, 
      previousScene: 'categories' 
    });
  };

  _renderItemBanner = (item, index) => {
    const { imagesBaseHost } = this.props;
    const { home_banners } = this.props.imagesPaths;
    const { block_data } = item;
    const imageUrl = HomeManager.getImageUrl(block_data);
    const bannerType = HomeManager.bannerType(block_data);
    const bannerTitle = HomeManager.bannerTitle(block_data);
    const bannerValue = HomeManager.bannerValue(block_data);
    const bannerCategories = HomeManager.bannerCategories(block_data);
    const bannerIncludeFilters = HomeManager.bannerIncludeFilters(block_data);
    const bannerCategoriesFilters =
      HomeManager.bannerCategoriesFilters(block_data);

    // No banner clickable
    if (bannerType === BannerType.BANNER && !bannerValue) {
      return (
        <View style={styles.containerItem}>
          <AsyncImage
            source={{ uri: `${imagesBaseHost}${home_banners}${imageUrl}` }}
            resizeMode={'contain'}
            style={styles.image}
          />
        </View>
      );
    }

    // Banner open product or category
    return (
      <TouchableOpacity
        style={styles.containerItem}
        onPress={() =>
          this._onPressBanner(
            bannerType,
            bannerTitle,
            bannerValue,
            bannerCategories,
            bannerIncludeFilters,
            bannerCategoriesFilters,
          )
        }>
        <AsyncImage
          source={{ uri: `${imagesBaseHost}${home_banners}${imageUrl}` }}
          resizeMode={'contain'}
          style={styles.image}
        />
      </TouchableOpacity>
    );
  };

  _renderItemProductList = (item, index) => {
    const { imagesBaseHost, attributes, cart } = this.props;
    const { products } = this.props.imagesPaths;
    const { product_list } = this.props.imagesResolutions;
    const mainImage = getProductMainImage(item);
    const name = getProductName(item);
    const price = getProductPrice(item);
    const specialPrice = getProductPriceSpecial(item);
    const showUnit = getProductShowUnit(item);
    const measureUnit = getProductMeasureUnit(item);
    const hasOptions = getProductHasOptions(item);
    const promotion = getPromotion(item);
    const tags = getProductTags(
      attributes,
      getAtributes(item),
      getHasDinitos(item),
      getDinitos(item),
    );
    const cartItems = getCartItems(cart);
    const minOrderQty = getMinOrderQty(item);
    const productCart = getProductInCart(item, cartItems);
    const productCartQty = getCartQuantity(productCart);

    return (
      <ElementProductList
        assets={this.state.assets}
        image={`${imagesBaseHost}${products}${product_list}/${mainImage}`}
        title={name}
        oldPrice={price}
        newPrice={specialPrice}
        showUnit={showUnit}
        loading={item.loading}
        loadingCartItem={productCart.loading}
        hasOptions={hasOptions}
        promotion={promotion}
        tags={tags}
        measureUnit={measureUnit}
        quantity={productCartQty}
        minOrderQty={minOrderQty}
        onPressAddToCart={() => this._onPressAddToCart(item)}
        onPressAddToLists={() => this._onPressAddToLists(item)}
        onPressDetails={() => this._onPressProductDetail(item)}
        onPressDecrease={() => this._onPressQuantityDecrease(productCart)}
        onPressIncrease={() => this._onPressQuantityIncrease(productCart)}
        onPressRemove={() => this._onPressRemoveProducts(productCart)}
      />
    );
  };

  _renderTitleProductList(title) {
    return (
      <View style={[styles.containerTitleProductList]}>
        <Text
          style={[
            Texts.titleBig,
            Texts.textColorSecond,
            Texts.alignCenter,
            { fontWeight: '500', marginBottom: 0 },
          ]}>
          {title}
        </Text>
      </View>
    );
  }
}

const heightBanner =
  Platform.OS === 'ios' ? Style.DEVICE_HEIGHT / 3.4 : Style.DEVICE_HEIGHT / 3.2;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerButtonDinoTurn: {
    flexDirection: 'row',
    height: 70,
    backgroundColor: Color.third,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: Color.primary,
    marginRight: Style.PADDING,
    marginLeft: Style.PADDING,
  },
  containerDinoTurn: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerQr: {
    marginBottom: Style.PADDING,
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerItem: {
    flex: 1,
    width: '100%',
    height: heightBanner,
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5,
    marginTop: Style.PADDING_LESS5,
  },
  containerTitleProductList: {
    //width: '100%',
    marginLeft: Style.PADDING_LESS5,
    marginRight: Style.PADDING_LESS5,
  },
  containerButtonQr: {
    flexDirection: 'row',
    height: 40,
    backgroundColor: Color.yellowButtonFloat,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageBackground: {
    width: '100%',
    height: heightBanner,
    backgroundColor: Color.grayBanner,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10,
  },
  imageQr: {
    width: 30,
    height: 30,
    marginLeft: Style.PADDING_LESS5,
    tintColor: Color.primary,
  },
  imageFish: {
    width: 80,
    height: 80,
    marginLeft: Style.PADDING,
  },
  imageButtonDinoTurn: {
    flex: 0.4,
    width: '100%',
    height: '100%',
  },
  containerContent: {
    height: heightBanner,
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5,
  },
  containerContentMiddle: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING_LESS5,
    borderRadius: 10,
  },
  containerContentMiddleText: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: Style.PADDING_LESS5,
  },
  containerImageRight: {
    flex: 0.57,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerImageLeft: {
    flex: 0.43,
  },

  imageQr2: {
    justifyContent: 'center',
    alignItems: 'center',
    width: '80%',
    height: '80%',
  },
  categoryTitle: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    color: 'white',
    padding: 5,
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
});

const mapStateToProps = ({
  AppReducer,
  AccessDataReducer,
  CartReducer,
  HomeReducer,
  CategoriesReducer,
  UserReducer,
  ScheduleReservationReducer,
  UserExtraInfoReducer,
  ConsentModeReducer,
}) => {
  const {
    attributes,
    imagesBaseHost,
    imagesPaths,
    qrPaths,
    imagesResolutions,
    anniversary2020,
    popupConfig,
    x360Config,
    qrAccessToken,
    blackFridayStore,
    sopladeraPostcode,
  } = AppReducer;
  const { cart } = CartReducer;
  const { data, error, isLoading, loadApiHomes } = HomeReducer;
  const { data: categoriesData } = CategoriesReducer;
  const { dateEndReservation, idInterval } = ScheduleReservationReducer;
  const { accessToken, storeCode, postalCode } = UserReducer;
  const { email } = AccessDataReducer;
  const { qrId, offlineQrId, acceptPolitics, acceptAnalysis, acceptLocation, acceptWifi } = UserExtraInfoReducer;
  const { userShownModal } = ConsentModeReducer;

  return {
    attributes,
    imagesBaseHost,
    imagesPaths,
    qrPaths,
    imagesResolutions,
    anniversary2020,
    popupConfig,
    x360Config,
    cart,
    data,
    categoriesData,
    error,
    isLoading,
    loadApiHomes,
    dateEndReservation,
    idInterval,
    accessToken,
    storeCode,
    postalCode,
    email,
    qrId,
    offlineQrId,
    acceptPolitics,
    acceptAnalysis,
    acceptLocation,
    acceptWifi,
    outOfAnniversaryMessage: anniversary2020.message_out_promotion,
    userShownModal,
    qrAccessToken,
    blackFridayStore,
    sopladeraPostcode,
  };
};

const mapStateToPropsAction = {
  addToCartFromList,
  addPopupLogin,
  apiGetCart,
  apiGetCategories,
  apiGetCustomerExtraInfo,
  apiGetHome,
  apiGetFastPassBook,
  apiGetTaquilla,
  apiGetCustomerModalAlerts,
  apiGetMyScheduleReservation,
  apiGetShop,
  apiGetSopladeraCheck,
  beaconScan,
  calculateDiffTimeUserLocalizated,
  checkShowModalPolitics,
  checkBlackFriday,
  clearDataAnniversary,
  clearDataProduct,
  getFiltersCategoriesBanner,
  openAddToLists,
  setDataApp,
  setHomeDataState,
  setProductInfo,
  quantityDecrease,
  quantityIncrease,
  removeProducts,
  setShowView,
  setUserDataProps,
};

export default connect(mapStateToProps, mapStateToPropsAction)(HomeContainer);
