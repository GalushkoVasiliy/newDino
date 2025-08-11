import { StyleSheet } from 'react-native';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

export const summaryStyles = StyleSheet.create({
  containerBlackFriday: {
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    marginTop: Style.PADDING_LESS5,
    paddingTop: Style.PADDING,
  },
  containerBlock: {
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
    marginBottom: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
  containerBlockLoading: {
    paddingVertical: Style.PADDING3,
  },
  containerCardDiscount: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: Style.PADDING,
  },
  containerCoupon: {
    marginBottom: Style.PADDING,
  },
  containerCouponRow: {
    flexDirection: 'row',
  },
  containerDinoBPBalance: {
    flex: 1,
    flexDirection: 'row',
  },
  containerItem: {
    flexDirection: 'row',
  },
  containerLoading: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    paddingRight: Style.PADDING,
  },
  containerProducts: {
    marginBottom: Style.PADDING,
  },
  containerSubtotalProducts: {
    flexDirection: 'row',
  },
  containerScratchAndWin: {
    flexDirection: 'row',
    marginTop: Style.PADDING,
  },
  containerSubtotalShipping: {
    flexDirection: 'row',
    marginBottom: Style.PADDING,
  },
  containerTotal: {
    marginBottom: Style.PADDING3,
  },
  textButton: {
    fontWeight: 'bold',
  },
  textRow: {
    flex: 0.7,
    fontWeight: '800',
  },
  textRowSmaller: {
    flex: 0.65,
    fontWeight: '800',
  },
  textRowValue: {
    flex: 0.3,
    fontWeight: '800',
  },
  textRowValueBigger: {
    flex: 0.35,
    fontWeight: '800',
  },
  textNormalWeight: {
    fontWeight: 'normal',
  },
  textTotal: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primary,
  },
  title: {
    fontWeight: 'normal',
  },
});
