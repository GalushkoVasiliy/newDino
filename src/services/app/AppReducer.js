import Types, { BeaconType } from './Types';
import { strings } from '../../resources/locales/i18n';

const INITIAL_STATE = {
  alertConfig: null,
  anniversary2020: [],
  appIsReady: false,
  appDownloadUrlIos: '',
  appDownloadUrlAndroid: '',
  appForceUpdate: false,
  appAndroidRating: false,
  appIosRating: false,
  apiVersion: 0,
  appValidating: false,
  attributes: [],
  availableRegions: [],
  blackFridayStore: false,
  blackFridayEnabled: false,
  blackFridayEnterMsg: '',
  blackFridayExitMsg: '',
  blackFridayStockAdviceMsg: '',
  beaconsData: [],
  catalogConfig: null,
  checkoutFailureUrl: '',
  checkoutSuccessUrl: '',
  checkoutNoTimeslotsMessage: '',
  cpChangeWarningMessage: '',
  cpChangeWarningTitle: '',
  contactOptions: [],
  contactHours: '',
  contactInfo: null,
  contactLegalText: '',
  contactLegalUrl: '',
  registerLegalText: '',
  registerLegalUrl: '',
  dataDigitalTicketOnboarding: [],
  dataRatingScores: [],
  dataInitAppOnboarding: [],
  defaultWifi: null,
  deliveryTopbarConfig: null,
  dinitosAccumulatedEnabled: false,
  dinoTurnInfo: null,
  enableRegister: true,
  employeeUrl: '',
  excludeSelectedRewards: false,
  fastPass: null,
  filterDinitosHistory: [],
  footerSocialMedia: null,
  hispamerCoupons: null,
  homaiConfig: null,
  homaiOnboarding: null,
  loginConfig: null,
  iconsBaseHost: '',
  imagesBaseHost: '',
  imagesPaths: null,
  imagesResolutions: null,
  invoiceFormData: '',
  onlyDigitalTicketBackground: null,
  onlyDigitalTicketTime: 0,
  navigationConfig: null,
  paymentServiceProvider: '',
  planDinoBp: '',
  pkpassAccessToken: '',
  pkpassPaths: '',
  preferences: null,
  pollsConfig: '',
  popupConfig: null,
  productReplaceOptions: [],
  publitasConfig: null,
  qrAccessToken: null,
  qrPaths: '',
  redsysInAppLimit: '',
  rewardsPercentage: 0,
  rewardText: null,
  rgpdInfo: null,
  registerTexts: null,
  storeSearchConfig: null,
  shippingRefreshTime: '',
  shippingMapConfig: null,
  securityConfig: null,
  sectionEcoDino: null,
  sopladeraAccessible: '',
  sopladeraCartMessage: '',
  sopladeraExitMessage: '',
  sopladeraExitPostcode: '',
  sopladeraPostcode: '',
  sopladeraPostcodeMessage: '',
  sopladeraWrongMessage: '',
  error: '',
  isLoading: false,
  textDinitosHistory: null,
  tiendeo: [],
  timeScheduleReservation: null,
  timeslotActive: false,
  timeslotRenewMax: null,
  timeslotRateExceptionConfig: null,
  removeCustomer: null,
  showInitialOnboarding: true,
  url: '',
  wifi: null,
  walletEnabled: false,
  walletShowInAccount: false,
  walletShowInCheckout: false,
  x360Config: null,
  x360Sections: [],
  x360ShopPopupMeters: '',
  x360ShopPopupText1: '',
  x360ShopPopupText2: '',
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** API VERSION **/
    case Types.GET_API_VERSION_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_API_VERSION_START:
      return { ...state, error: '' };

    case Types.GET_API_VERSION_SUCCESS:
      return {
        ...state,
        appDownloadUrlIos: action.payload.app_download_url_ios,
        appDownloadUrlAndroid: action.payload.app_download_url_android,
        appForceUpdate: action.payload.app_force_update,
        apiVersion: action.payload.app_version,
        appValidating: action.payload.app_validating,
      };

    /** GLOBAL CONFIG **/
    case Types.GET_GLOBAL_CONFIG_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_GLOBAL_CONFIG_START:
      return { ...state, error: '' };

    case Types.GET_GLOBAL_CONFIG_SUCCESS:
      console.log('=== AppReducer GET_GLOBAL_CONFIG_SUCCESS DEBUG ===');
      console.log('Previous state:', state);
      console.log('Action payload:', action.payload);
      console.log('images_base_host:', action.payload?.images_base_host);
      console.log('icons_base_host:', action.payload?.icons_base_host);
      console.log('images_paths:', action.payload?.images_paths);
      console.log('tiendeo from API:', action.payload?.tiendeo);
      console.log('tiendeo type:', typeof action.payload?.tiendeo);
      console.log('tiendeo enabled:', action.payload?.tiendeo?.enabled);
      
      let salesData = [{ value: 0, label: strings('job.selectAnIsland') }];

      if (
        action.payload.sales_data !== '' &&
        action.payload.sales_data !== null
      ) {
        if (action.payload.sales_data !== '') {
          let jsonSalesData = JSON.parse(action.payload.sales_data);
          Object.keys(jsonSalesData).map(function (key, index) {
            salesData.push({
              value: index + 1,
              label: jsonSalesData[key].isla,
              offers: jsonSalesData[key].ofertas,
              key: key,
            });
          });
        }
      }

      let tiendeoSalesData = [
        { value: 0, label: strings('job.selectAnIsland') },
      ];

      if (action.payload.tiendeo && action.payload.tiendeo.island_cities) {
        let jsonTiendeoIslandCities = action.payload.tiendeo.island_cities;
        jsonTiendeoIslandCities.map(function (key, index) {
          tiendeoSalesData.push({
            value: index + 1,
            label: key.label,
            offers: key.cities[0],
          });
        });
      }

      const productReplaceOptionsData = [
        {
          value: '0',
          label: strings('placeholder.chooseASubstitutionCriterion'),
        },
      ];
      const productReplaceOptions = action.payload.product_replace_options.sort(
        (a, b) => a.position - b.position,
      );

      productReplaceOptions.map(item => {
        productReplaceOptionsData.push(item);
      });

      const shopIslands = [
        { value: '', label: strings('job.selectAnIsland'), cities: [] },
      ];

      action.payload.shop_islands.map(item => {
        shopIslands.push({
          value: item.id,
          label: item.label,
          cities: item.cities.map((city, index) => {
            return {
              value: index,
              label: city,
            };
          }),
        });
      });

      const wishlistSubscribeFrequencies = [
        {
          value: '0',
          label: strings('lists.selectTheFrequency'),
          position: 0,
        },
      ];

      if (
        action.payload.wishlist_subscribe_frequencies !== undefined &&
        action.payload.wishlist_subscribe_frequencies !== ''
      ) {
        action.payload.wishlist_subscribe_frequencies.map(function (
          item,
          index,
        ) {
          wishlistSubscribeFrequencies.push({
            value: item.value,
            label: item.label,
            position: parseInt(item.position) + 1,
          });
        });
      }

      wishlistSubscribeFrequencies.sort((a, b) => a.position - b.position);

      const beaconSections = {
        checkout: [],
        section: [],
        welcome: [],
      };

      if (
        action.payload.x360_sections !== undefined &&
        action.payload.x360_sections !== ''
      ) {
        action.payload.x360_sections.map(item => {
          if (BeaconType.CHECKOUT === item.internal_code) {
            beaconSections.checkout.push(item.beacon_id);
          } else if (BeaconType.SECTION === item.internal_code) {
            beaconSections.section.push(item.beacon_id);
          } else if (BeaconType.WELCOME === item.internal_code) {
            beaconSections.welcome.push(item.beacon_id);
          }
        });
      }

      const shippingStatus = action.payload.shipping_status.sort(
        (a, b) => a.position - b.position,
      );

      const anniversaryIslands = [
        { value: '', label: strings('job.selectAnIsland') },
      ];

      if (
        action.payload.anniversary2020 &&
        action.payload.anniversary2020.islands
      ) {
        action.payload.anniversary2020.islands.map(item => {
          anniversaryIslands.push({
            value: item.id,
            label: item.label,
          });
        });
      }

      const dataPhoneAllowedCountries = [];

      if (
        action.payload.login_config &&
        action.payload.login_config.phone_allowed_countries
      ) {
        action.payload.login_config.phone_allowed_countries.map(item => {
          dataPhoneAllowedCountries.push({
            id: item.code,
            name: item.flag + ' ' + item.dial_code,
            address: '',
          });
        });
      }

      const finalState = {
        ...state,
        alertConfig: action.payload.alert_config,
        anniversary2020: {
          ...action.payload.anniversary2020,
          islands: anniversaryIslands,
        },
        appAndroidRating: action.payload.app_android_rating,
        appIosRating: action.payload.app_ios_rating,
        attributes: action.payload.attributes,
        availableRegions: action.payload.available_regions,
        blackFridayStore: action.payload.blackfriday_store === '1', // Converted to boolean
        blackFridayEnabled: action.payload.blackfriday_enabled === '1', // Converted to boolean
        blackFridayEnterMsg: action.payload.blackfriday_enter_msg,
        blackFridayExitMsg: action.payload.blackfriday_exit_msg,
        blackFridayStockAdviceMsg: action.payload.blackfriday_stock_advice_msg,
        beaconSections: beaconSections,
        beaconsData: action.payload.beacons_data,
        catalogConfig: action.payload.catalog_config,
        checkoutFailureUrl: action.payload.checkout_failure_url,
        checkoutSuccessUrl: action.payload.checkout_success_url,
        checkoutNoTimeslotsMessage:
          action.payload.checkout_no_timeslots_message,
        contactOptions: action.payload.contact_options,
        contactHours: action.payload.contact_hours,
        contactLegalText: action.payload.contact_legal_text,
        contactLegalUrl: action.payload.contact_legal_url,
        contactInfo: action.payload.contact_info,
        cpChangeWarningMessage: action.payload.cp_change_warning_message,
        cpChangeWarningTitle: action.payload.cp_change_warning_title,
        customerPasswordConfig: action.payload.customer_password_config,
        dataDigitalTicketOnboarding: action.payload.digital_ticket_onboarding,
        dataInitAppOnboarding: action.payload.onboarding,
        dataRatingScores: action.payload.ratings_score,
        deliveryDinitosEnable: action.payload.delivery_dinitos_enabled,
        deliveryDinitosLimit: action.payload.delivery_dinitos_limit,
        defaultWifi: action.payload.default_wifi,
        deliveryTopbarConfig: action.payload.delivery_topbar_config,
        dinitosAccumulatedEnabled: action.payload.dinitos_accumulated_enabled,
        dinitosCmsBlock: action.payload.dinitos_cms_block,
        dinitosTextMessage: action.payload?.dinitos_text_message,
        dinoTurnBackground: action.payload.dinoturno_background,
        dinoTurnInfo: action.payload.dinoturno_info,
        employeeUrl: action.payload.employee_url,
        enableRegister: action.payload.enable_register,
        excludeSelectedRewards:
          action?.payload?.reward_text?.exclude_selected_rewards,
        fastPass: action.payload.fast_pass,
        filterDinitosHistory: action.payload.filter_dinitos_history,
        footerSocialMedia: action.payload.footer_social_media,
        hispamerCoupons: action.payload.hispamer_coupons,
        homaiConfig: action.payload.homai_config,
        homaiOnboarding: action.payload.homai_onboarding,
        loginConfig: {
          ...action.payload.login_config,
          dataPhoneAllowedCountries,
        },
        imagesBaseHost: action.payload.images_base_host,
        iconsBaseHost: action.payload.icons_base_host,
        imagesPaths: action.payload.images_paths,
        imagesResolutions: action.payload.images_resolutions,
        invoiceFormData: action.payload.invoice_form_data,
        onlyDigitalTicketBackground:
          action.payload.only_digital_ticket_background,
        onlyDigitalTicketTime: action.payload.only_digital_ticket_time,
        navigationConfig: action.payload.navigation_config,
        paymentServiceProvider: action.payload.payment_service_provider,
        paymentRedirectAdvice: action.payload.payment_redirect_advice,
        pkpassAccessToken: action.payload.pkpass_access_token,
        pkpassPaths: action.payload.pkpass_paths,
        pickupDinitosEnable: action.payload.pickup_dinitos_enabled,
        pickupDinitosLimit: action.payload.pickup_dinitos_limit,
        pickupPointDinitosEnable: action.payload.pickup_point_dinitos_enabled,
        pickupPointDinitosLimit: action.payload.pickup_point_dinitos_limit,
        planDinoBp: action.payload.plan_dino_bp,
        pollsConfig: action.payload.polls_config,
        popupConfig: action.payload.popup_config,
        preferences: action.payload.preferences,
        productReplaceOptions: productReplaceOptionsData, // Sort by position (ASC)
        publitasConfig: action.payload.publitas_config,
        qrAccessToken: action.payload.qr_access_token,
        qrPaths: action.payload.qr_paths,
        registerLegalText: action.payload.register_legal_text,
        registerLegalUrl: action.payload.register_legal_url,
        rewardsPercentage: action.payload?.rewards_products_percentage,
        rewardText: action.payload?.reward_text || null,
        rgpdInfo: action.payload.rgpd_info,
        registerTexts: action.payload.register_texts,
        redsysInAppLimit: action.payload.redsys_inapp_limit,
        salesData: salesData,
        salesPath: action.payload.sales_path,
        sharing: action.payload.sharing,
        shippingStatus: shippingStatus,
        shippingTopBarMessage: action.payload.shipping_topbar_message,
        shippingRefreshTime: action.payload.shipping_refresh_time,
        shippingMapConfig: action.payload.shipping_map_config,
        securityConfig: action.payload.security_config,
        sectionEcoDino: action.payload.section_eco_dino,
        shopIslands: shopIslands,
        sponsorshipFormText: action.payload.sponsorship_form_text,
        storeSearchConfig: action.payload.store_search_config,
        sopladeraAccessible: action.payload.sopladera_accessible,
        sopladeraExitMessage: action.payload.sopladera_exit_message,
        sopladeraExitPostcode: action.payload.sopladera_exit_postcode,
        sopladeraCartMessage: action.payload.sopladera_cart_message,
        sopladeraPostcode: action.payload.sopladera_postcode,
        sopladeraPostcodeMessage: action.payload.sopladera_postcode_message,
        sopladeraWrongMessage: action.payload.sopladera_wrong_postcode_message,
        removeCustomer: action.payload.remove_customer,
        textDinitosHistory: action.payload?.text_dinitos_history,
        tiendeo: action.payload.tiendeo,
        tiendeoSalesData: tiendeoSalesData,
        timeScheduleReservation: action.payload.timeslot_booking_max,
        timeslotActive: action?.payload?.timeslot_active,
        timeslotRenewMax: action.payload.timeslot_renew_max,
        timeslotRateExceptionConfig:
          action?.payload?.timeslot_rate_exception_config || null,
        wishlistSubscribeFrequencies: wishlistSubscribeFrequencies,
        walletEnabled: action.payload.wallet_enabled,
        walletShowInAccount: action.payload.wallet_show_in_account,
        walletShowInCheckout: action.payload.wallet_show_in_checkout,
        x360Config: action.payload.x360_config,
        x360Sections: action.payload.x360_sections,
        x360ShopPopupMeters: action.payload.x360_shop_popup_meters,
        x360ShopPopupText1: action.payload.x360_shop_popup_text1,
        x360ShopPopupText2: action.payload.x360_shop_popup_text2,
        wifi: action.payload.wifi,
      };

      console.log('=== AppReducer GET_GLOBAL_CONFIG_SUCCESS final state ===');
      console.log('tiendeo being set to state:', action.payload.tiendeo);
      console.log('tiendeoSalesData being set to state:', tiendeoSalesData);
      console.log('publitasConfig being set to state:', action.payload.publitas_config);

      return finalState;

    /** URL **/
    case Types.GET_URL_FAILED:
      return { ...state, error: action.payload };

    case Types.GET_URL_START:
      return { ...state, error: '' };

    case Types.GET_URL_SUCCESS:
      console.log('=== AppReducer GET_URL_SUCCESS DEBUG ===');
      console.log('Previous url:', state.url);
      console.log('New url payload:', action.payload);
      console.log('New url type:', typeof action.payload);
      console.log('New url length:', action.payload ? action.payload.length : 'undefined');
      
      return {
        ...state,
        url: action.payload,
      };

    /** UPDATE STATE **/
    case Types.SET_DATA_PUSH_NOTIFICATION:
      return {
        ...state,
        phoneId: action.payload.phoneId,
        tokenPush: action.payload.tokenPush,
      };

    case Types.SET_LOADING_APP:
      return { ...state, isLoading: action.payload };

    /** UPDATE STATE **/
    case Types.SET_DATA_APP:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_APP_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
