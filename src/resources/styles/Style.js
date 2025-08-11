import React from 'react';
import { Dimensions, Platform } from 'react-native';
import Utils from '../../utils/Utils';

// Pre-calculate Device Dimensions for better performance
const x = Dimensions.get('window').width;
const y = Dimensions.get('window').height;

// Calculating ratio from iPhone breakpoints
const ratioX = x < 375 ? (x < 320 ? 0.75 : 0.875) : 1;
const ratioY = y < 568 ? (y < 480 ? 0.75 : 0.875) : 1;

// We set our base font size value
const base_unit = 16;

// We're simulating EM by changing font size according to Ratio
const unit = base_unit * ratioX;

// We add an em() shortcut function
function em(value) {
  return unit * value;
}

const majorVersionIOS = parseInt(Platform.Version, 10);
const paddingTopIOS = majorVersionIOS < 11 ? 15 : 0;
const navBarHeight = Platform.OS === 'ios' ? 54 : 54; //IOS 43.4
const navBarStatusHeight = 25;
// const paddingTop = majorVersionIOS < 11 ? 35 : 15;
// const marginTopSafeAreaiOS = Platform.OS === 'ios' ? paddingTopIOS : 0;

// Then we set our styles with the help of the em() function
const Style = {
  // GENERAL
  DEVICE_WIDTH: x,
  DEVICE_HEIGHT: y,
  RATIO_X: ratioX,
  RATIO_Y: ratioY,
  UNIT: em(1),
  PADDING_LESS0: em(1),
  PADDING_LESS1: em(0.1),
  PADDING_LESS2: em(0.2),
  PADDING_LESS25: em(0.25),
  PADDING_LESS3: em(0.3),
  PADDING_LESS4: em(0.4),
  PADDING_LESS5: em(0.5),
  PADDING_LESS6: em(0.6),
  PADDING_LESS7: em(0.7),
  PADDING_LESS8: em(0.8),
  PADDING_LESS9: em(0.9),
  PADDING: em(1.25),
  PADDING1: em(1.5),
  PADDING2: em(1.75),
  PADDING3: em(2.0),
  PADDING4: em(2.5),
  PADDING5: em(3.0),
  PADDING_TOP_SAFE_AREA: Platform.OS === 'ios' ? paddingTopIOS : 0,

  // CARD
  CARD_WIDTH: x - em(1.25) * 2,
  CARD_HEIGHT: (x - em(1.25) * 2) * (3 / 5),
  CARD_PADDING_X: em(1.875),
  CARD_PADDING_Y: em(1.25),

  // NAVIGATION
  NAV_BAR_HEIGHT: navBarHeight,
  NAV_BAR_STATUS_HEIGHT: navBarStatusHeight,

  //TABLE
  TABLE_HEIGHT: Utils.isIphoneX(x, y) ? (y - 380) / 7 : (y - 310) / 7,
  CALENDAR_DAYS: (x - 65) / 6,
  CALENDAR_HOURS: (x - 50) / 2,

  //FORM ANIVERSARIO
  ANNIVERSARY: (x - (em(1.25) * 4 + em(0.2) * 12)) / 6,

  // FONT
  FONT_FAMILY: 'system font',
  FONT_SIZE: em(1),
  FONT_SIZE_SMALLER_2: em(0.4),
  FONT_SIZE_SMALLER_1: em(0.65),
  FONT_SIZE_SMALLER: em(0.75),
  FONT_SIZE_SMALL: em(0.875),
  FONT_SIZE_TITLE: em(1.25),
  FONT_SIZE_TITLE_BIG: em(1.5),
  FONT_SIZE_TITLE_BIGGER: em(1.75),
  FONT_SIZE_TITLE_BIGGER2: em(1.9),
  FONT_SIZE_TITLE_BIGGEST: em(2.25),
  FONT_SIZE_TITLE_MEGA_BIGGEST: em(3.5),

  // ICONS
  ICON_SIZE: y / 34, //navBarHeight / 2.5 //
};

export { Style };
