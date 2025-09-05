import { Style } from '../styles';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
// import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
// const { setDynamicLoadingEnabled } = require('react-native-vector-icons');

// import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';
// import { FontAwesome } from "@react-native-vector-icons/fontawesome5";
import { MaterialIcons } from '@react-native-vector-icons/material-icons';
// import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

import Color from '../values/Color';

let singleton = {};
const iconSize = Style.ICON_SIZE;
export const GlyphMaps = Object.freeze({
  FONT_AWESOME: FontAwesome,
  MATERIAL: MaterialIcons,
  // SIMPLE_LINE_ICONS: SimpleLineIcons,
});

// try {
//   if (setDynamicLoadingEnabled) {
//     setDynamicLoadingEnabled(false);
//     console.log('Dynamic loading disabled in assets.js');
//   }
// } catch (error) {
//   console.log('Could not disable dynamic loading in assets.js');
// }

// console.log(SimpleLineIcons, 'SimpleLineIcons');

const fontAwesomeIcons = ['recycle', 'times-circle', 'truck'];
const materialIcons = ['search', 'store'];
export const SimpleLineIconsArray = [
  'arrow-down',
  'arrow-left',
  'arrow-right',
  'arrow-up',
  'arrow-up-circle',
  'badge',
  'calendar',
  'clock',
  'close',
  'credit-card',
  'cup',
  'basket',
  'basket-loaded',
  'book-open',
  'briefcase',
  'bubble',
  'eye',
  'earphones-alt',
  'fire',
  'folder-alt',
  'home',
  'hourglass',
  'globe',
  'grid',
  'info',
  'list',
  'link',
  'location-pin',
  'login',
  'magnifier',
  'map',
  'menu',
  'note',
  'options',
  'options-vertical',
  'pencil',
  'people',
  'phone',
  'present',
  'refresh',
  'reload',
  'screen-smartphone',
  'star',
  'social-facebook',
  'social-instagram',
  'social-twitter',
  'social-pinterest',
  'social-youtube',
  'settings',
  'share',
  'trash',
  'user',
  'wallet',
  'wrench',
  'support',
  'user-unfollow',
];

const localAssets = {
  icAddress: require('./icons/ic_address.png'),
  icAffluence: require('./icons/ic_affluence.png'),
  icArrowRightBlack: require('./icons/icon-arrow-go.png'),
  icArrowRight: require('./icons/ic_arrow_right.png'),
  icBack: require('./icons/ic_back.png'),
  icBalloons: require('./icons/ic_balloons.png'),
  icBell: require('./icons/ic_bell.png'),
  icBarcode: require('./icons/ic_barcode.png'),
  icBrochure: require('./icons/ic_brochure.png'),
  icCar: require('./icons/ic_car.png'),
  icCards: require('./icons/ic_cards.png'),
  icCall: require('./icons/ic_call.png'),
  icClose: require('./icons/ic_close.png'),
  icCookies: require('./icons/ic_cookies.png'),
  icCoupon: require('./icons/ic_coupon.png'),
  icDino: require('./icons/ic_dino.png'),
  icDefaultCategory: require('./icons/ic_default_category.png'),
  icDinoTurno: require('./icons/ic_dinoturno.png'),
  icFastPass: require('./icons/ic_fast_pass.png'),
  icFish: require('./icons/ic_fish.png'),
  icMagnifier: require('./icons/ic_magnifier.png'),
  icMarker: require('./icons/ic_marker.png'),
  icMarkerDino: require('./icons/ic_marker_dino.png'),
  icMarkerList: require('./icons/ic_marker_list.png'),
  icMarkerTracking: require('./icons/ic_marker_tracking.png'),
  icMore: require('./icons/ic_more.png'),
  icMotorcycle: require('./icons/ic_motorcycle.png'),
  icMyDinitos: require('./icons/ic_my_dinitos.png'),
  icMyLocation: require('./icons/ic_my_location.png'),
  icNews: require('./icons/ic_news.png'),
  icOk: require('./icons/icon-ok.png'),
  icOrder: require('./icons/ic_order.png'),
  icPadlock: require('./icons/ic_padlock.png'),
  icPrivacy: require('./icons/ic_privacy.png'),
  icQr: require('./icons/ic_qr.png'),
  icRecycling: require('./icons/ic_recycling.png'),
  icRemove: require('./icons/ic_remove.png'),
  icSecurity: require('./icons/ic_security.png'),
  icShop: require('./icons/ic_shop.png'),
  icShoppingCart: require('./icons/ic_shopping_cart.png'),
  icShoppingOnline: require('./icons/ic_shopping_online.png'),
  icShopOnline: require('./icons/ic_shop_online.png'),
  icRemoveCustomer: require('./icons/ic_remove_customer.png'),
  icTabShop: require('./icons/ic_tab_shop.png'),
  icTabList: require('./icons/ic_tab_list.png'),
  icTabUser: require('./icons/ic_tab_user.png'),
  icTabMenu: require('./icons/ic_tab_menu.png'),
  icTabOptions: require('./icons/ic_tab_options.png'),
  icTabBrochures: require('./icons/ic_tab_brochures.png'),
  icTicketDigital: require('./icons/ic_ticket_digital.png'),
  icTruck: require('./icons/ic_truck.png'),
  icWarning: require('./icons/ic_warning.png'),
  icWifi: require('./icons/ic_wifi.png'),
  icInRaffle: require('./icons/ic_inRaffle.png'),
  icNotInRaffle: require('./icons/ic_notInRaffle.png'),
  icScratchAnniversary: require('./icons/ic_scratch_anniversary.png'),
  icScratchGreen: require('./icons/ic_scratch_green.png'),
  icSustainability: require('./icons/ic_sustainability.png'),
  imgBackgroundSplashScreen: require('./images/img_background_splash_screen.jpg'),
  imgCardBP: require('./images/img_cardBP.png'),
  imgCardClient: require('./images/img_tarjeta_compra.png'),
  imgCardEmployee: require('./images/img_card_employee.png'),
  imgCartEmpty: require('./images/img_cart_empty.png'),
  imgCartQr: require('./images/img_cart_qr.png'),
  imgCheckoutError: require('./images/img_checkout_error.png'),
  imgCheckoutSuccess: require('./images/img_checkout_success.png'),
  imgConfeti: require('./images/img_confeti.png'),
  imgDinoHead: require('./images/img_dino_head.png'),
  imgDinosaur: require('./images/img_dinosaur.png'),
  imgLogoTicket: require('./images/logo_hiperdino_ticket.jpg'),
  imgLogo: require('./images/logo_letters_hiperdino_primary.png'),
  imgLogoBlackFriday: require('./images/logo_black_friday.png'),
  imgLogoCard: require('./images/logo-tarjeta.png'),
  imgLogoLettersPrimary: require('./images/logo_letters_hiperdino_primary.png'),
  imgLogoLettersWhite: require('./images/logo_letters_hiperdino.png'),
  imgLogoSopladera: require('./images/logo_sopladera.png'),
  imgMasterCard: require('./images/img_mastercard.png'),
  imgQR: require('./images/img_qr.png'),
  imgRecipesList: require('./images/img_recipes_list.png'),
  imgPlaceholder: require('./images/img_dino_head.png'),
  imgLetter: require('./images/img_letter_open.png'),
  imgTicket: require('./images/img_ticket.png'),
  imgVisa: require('./images/img_visa.png'),
  imgWalletCard: require('./images/img_wallet_card.png'),
  imgScratchedParticipation: require('./images/img_scratched_participation.png'),
  imgWinBackground: require('./images/img_win_background.png'),
  imgScratchableCard: require('./images/img_scratchable_card.jpeg'),
};

/** ********* **/
/** SINGLETON **/
/** ********* **/
const getAsset = async () => {
  if (!singleton || !Object.keys(singleton).length) {
    console.log('No singleton - calling getAssets()');
    singleton = await getAssets();
  }

  // console.log("Singleton: ", singleton);
  return singleton;
};

const getAssets = async () => {
  try {
    const fontAwesomePromise = getIcons(fontAwesomeIcons, iconSize, Color.white, GlyphMaps.FONT_AWESOME);
    const materialPromise = getIcons(materialIcons, iconSize, Color.white, GlyphMaps.MATERIAL);
    const simpleLinePromise = getIcons(SimpleLineIconsArray, iconSize, Color.white, GlyphMaps.SIMPLE_LINE_ICONS);
    await Promise.all([fontAwesomePromise, materialPromise, simpleLinePromise]);
    
    console.log('All icons loaded successfully. Singleton keys:', Object.keys(singleton));
    return singleton;
  } catch (error) {
    console.error('Error loading icons:', error);
    return singleton;
  }
};

const getIcon = async (name, size, color, glyphMaps) => {
  const icon = glyphMaps ? glyphMaps : GlyphMaps.SIMPLE_LINE_ICONS;

  return await icon.getImageSource(name, size, color).then(source => {
    return source;
  });
};

const getIcons = async (assetsArray, size, color, glyphMaps) => {
  const icon = glyphMaps ? glyphMaps : GlyphMaps.SIMPLE_LINE_ICONS;
  console.log(assetsArray, 'assetsArray', glyphMaps)
  try {
    const iconPromises = assetsArray.map(async item => {
      const iconSource = await getIcon(item, size, color, icon);
      return { [item]: iconSource };
    });
    
    const iconResults = await Promise.all(iconPromises);
    
    // Update singleton with all loaded icons
    iconResults.forEach(iconItem => {
      singleton = { ...singleton, ...iconItem };
    });
    
    console.log(singleton, 'singleton');

    console.log(`Loaded ${iconResults.length} icons for ${glyphMaps?.name || 'unknown'} set`);
    return iconResults;
  } catch (error) {
    console.error('Error loading icons:', error);
    return [];
  }
};

export { getAsset, getAssets, getIcon, localAssets };
