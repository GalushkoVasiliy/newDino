import { StyleSheet } from 'react-native';
import { Style } from './Style';
import Color from '../values/Color';

const buttonWidth = 250;
const buttonHeight = Style.DEVICE_HEIGHT / 14;
const borderRadius = 5;
const Buttons = StyleSheet.create({
  back: {
    tintColor: 'black',
    height: 40,
    width: 40,
  },
  backgroundBlack: {
    backgroundColor: Color.black,
  },
  backgroundDarkGray: {
    backgroundColor: Color.darkgrey,
  },
  backgroundLightGrey: {
    backgroundColor: Color.lightGrey,
  },
  backgroundSecond: {
    backgroundColor: Color.second,
  },
  backgroundWhite: {
    backgroundColor: Color.white,
  },
  buttonBlack: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.gray,
    backgroundColor: Color.black,
    marginTop: 15,
  },
  buttonGrayGrayBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.gray,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonGrayGrayBorderDisabled: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.grayButtonDisabled,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonPrimary: {
    width: '100%',
    height: buttonHeight,
    borderRadius: borderRadius,
    backgroundColor: Color.primary,
    marginTop: 15,
  },
  buttonPrimaryBlackFriday: {
    width: '100%',
    height: buttonHeight,
    borderRadius: borderRadius,
    borderColor: Color.orangeBlackFriday,
    backgroundColor: Color.orangeBlackFriday,
    marginTop: 15,
  },
  buttonPrimarySopladera: {
    width: '100%',
    height: buttonHeight,
    borderRadius: borderRadius,
    backgroundColor: Color.primaryOrange,
    marginTop: 15,
  },
  buttonTransparent: {
    width: '100%',
    height: buttonHeight,
    backgroundColor: 'transparent',
  },
  buttonWhite: {
    width: '100%',
    height: buttonHeight,
    borderRadius: borderRadius,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhiteBlackBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.black,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhiteGrayBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.gray,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhitePrimaryBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.primary,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhitePrimarySopalderaBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.primaryOrange,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhitePrimaryBlackFridayBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.orangeBlackFriday,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhitePrimaryBorderSmall: {
    //width: '100%',
    //height: buttonHeight,
    padding: Style.PADDING_LESS5,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.primary,
    backgroundColor: Color.white,
    marginTop: 15,
  },
  buttonWhiteRedBorder: {
    width: '100%',
    height: buttonHeight,
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.red,
    backgroundColor: Color.white,
    marginTop: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonWhitePrimaryBorderDisabled: {
    borderWidth: 0,
    backgroundColor: Color.grayButtonDisabled,
  },
  buttonAllWidth: {
    width: Style.DEVICE_WIDTH,
    height: buttonHeight,
  },
  buttonBorderRadius: {
    height: buttonHeight,
    borderWidth: 1,
    borderColor: Color.black,
    borderRadius: borderRadius,
  },
  buttonBorderGreen: {
    height: buttonHeight,
    borderWidth: 1,
    borderColor: Color.primary,
    borderRadius: borderRadius,
  },
  buttonText: {
    fontSize: Style.FONT_SIZE,
  },
  buttonTextBold: {
    fontSize: Style.FONT_SIZE,
    fontWeight: '800',
  },
  indicator: {
    borderWidth: 1,
    borderColor: Color.black,
    backgroundColor: Color.white,
  },
  buttonWidth15: {
    width: Style.DEVICE_WIDTH / 1.5,
  },
  buttonWidthFull: {
    width: Style.DEVICE_WIDTH,
  },
  containerButtonAllWidth: {
    width: '100%',
    marginLeft: 0,
    marginRight: 0,
  },
  containerButtonHalfWidth: {
    width: '50%',
    marginLeft: 0,
    marginRight: 0,
  },
  containerButton75Width: {
    width: '75%',
    marginLeft: 0,
    marginRight: 0,
  },
  containerButton80Width: {
    width: '80%',
    marginLeft: 0,
    marginRight: 0,
  },
  containerButton90Width: {
    width: '90%',
    marginLeft: 0,
    marginRight: 0,
  },
});

export { buttonHeight, Buttons };
