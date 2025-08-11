import {
  StyleSheet
} from "react-native";
import { Style } from "./Style";
import Color from "../values/Color";

const Texts = StyleSheet.create({
  alignCenter: {
    textAlign: 'center'
  },
  alignJustify: {
    textAlign: 'justify'
  },
  alignLeft: {
    textAlign: 'left'
  },
  alignRight: {
    textAlign: 'right'
  },
  detailTicketText: {
    fontSize: Style.FONT_SIZE_SMALL,
    fontWeight: '400',
    color: Color.primaryText
  },
  instructions: {
    fontSize: Style.FONT_SIZE,
    textAlign: 'center',
    color: Color.primaryText,
    marginBottom: 10,
  },
  priceRed: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.price,
    fontWeight: '700',
  },
  productDescription: {
    fontSize: Style.FONT_SIZE_SMALLER,
    color: Color.productDescription,
  },
  navBarDrawer:{
    fontSize: Style.FONT_SIZE_SMALLER,
    color: Color.second,
  },
  productTitle: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.black,
  },
  productPrice: {
    fontSize: Style.FONT_SIZE,
    fontWeight: '800'
  },
  productOldPrice: {
    fontSize: Style.FONT_SIZE_SMALLER,
    textDecorationLine: 'line-through',
    fontWeight: 'normal',
    color: Color.lightGrey,
  },
  subTitle: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primaryText,
    fontWeight: '400',
    marginBottom: 10
  },
  textColorBlack: {
    color: Color.black
  },
  textColorGray: {
    color: Color.gray
  },
  textColorGrayDisabled: {
    color: Color.grayButtonDisabled
  },
  textColorGrayLight: {
    color: Color.lightGrey
  },
  textColoGrayLine: {
    color: Color.grayLine
  },
  textColorPrice: {
    color: Color.price
  },
  textColorPrimary: {
    color: Color.primary
  },
  textColorPrimarySopaldera: {
    color: Color.primaryOrange
  },
  textColorPrimaryBlackFriday: {
    color: Color.orangeBlackFriday
  },
  textColorPrimaryText: {
    color: Color.primaryText
  },
  textColorThird: {
    color: Color.third
  },
  textColorRed: {
    color: Color.red
  },
  textColorSecond: {
    color: Color.second
  },
  textColorSecondText: {
    color: Color.secondText
  },
  textColorWhite: {
    color: Color.white
  },
  textDecorationUnderline: {textDecorationLine: 'underline'},
  textFontWeightBold: {
    fontWeight: 'bold'
  },
  textFontWeightNormal: {
    fontWeight: 'normal'
  },
  textNormal: {
    fontSize: Style.FONT_SIZE,
    fontWeight: 'normal',
    color: Color.primaryText,
  },
  textNormalTicket: {
    fontSize: Style.FONT_SIZE,
    fontWeight: 'normal',
    color: Color.primaryText,
    fontFamily: 'ticketing'
  },
  textSmall: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primaryText,

  },
  textSmallTicket: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.primaryText,
    fontFamily: 'ticketing'
  },
  textSmaller: {
    fontSize: Style.FONT_SIZE_SMALLER,
    color: Color.primaryText
  },
  title: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primaryText,
    fontWeight: '800',
    marginBottom: 10
  },
  titleBig: {
    fontSize: Style.FONT_SIZE_TITLE_BIG,
    color: Color.primaryText,
    fontWeight: '800',
    marginBottom: 10
  },
  titleBigger: {
    fontSize: Style.FONT_SIZE_TITLE_BIGGER,
    color: Color.primaryText,
    fontWeight: '800',
    marginBottom: 10
  },
  titleBiggerDinoTurn: {
    fontSize: Style.FONT_SIZE_TITLE_MEGA_BIGGEST,
    color: Color.white,
    fontWeight: '800',
  },
  titleForm: {
    textAlign: 'center',
    marginTop: 20
  },
  titleSmallGray: {
    fontSize: Style.FONT_SIZE_SMALL,
    color: Color.gray
  },
});

export { Texts };
