import { StyleSheet } from 'react-native';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

const imageSize = 100;

export const cartStyles = StyleSheet.create({
  buttonCoupon: {
    marginTop: 0,
  },
  buttonPrice: {
    marginTop: 0,
  },
  buttonText: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.white,
  },
  container: {
    flex: 1,
    backgroundColor: Color.white,
  },
  containerCoupon: {
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  containerEmpty: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerFooter: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.grayCart,
    padding: Style.PADDING,
    borderTopWidth: 1,
    borderColor: Color.lightGrey,
    paddingTop: 0,
  },
  containerImage: {
    width: '100%',
    height: imageSize,
    padding: Style.PADDING,
    marginTop: Style.PADDING,
  },
  containerItem: {
    margin: 0,
  },
  containerLine: {
    width: '100%',
    marginTop: 10,
    marginBottom: 10,
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,
  },
  containerSafeArea: {
    flex: 1,
    backgroundColor: Color.grayCart,
  },
  containerRecalculateCart: {
    backgroundColor: Color.primary,
    height: 50,
    justifyContent: 'center',
  },
  containerScrollView: {
    width: '100%',
    alignItems: 'center',
  },
  containerScrollViewContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  textItem: {
    fontWeight: 'normal',
    fontSize: Style.FONT_SIZE_SMALL,
  },
  textTitle: {
    width: '100%',
    fontSize: Style.FONT_SIZE,
    alignSelf: 'flex-start',
    color: Color.primary,
    textAlign: 'center',
    fontWeight: 'normal',
    marginBottom: Style.PADDING_LESS5,
  },
  textNormal: {
    fontSize: Style.FONT_SIZE,
    alignSelf: 'flex-start',
    textAlign: 'left',
    marginBottom: Style.PADDING,
  },
  textNormalCatalog: {
    fontSize: Style.FONT_SIZE,
    alignSelf: 'flex-start',
    textAlign: 'left',
    marginBottom: Style.PADDING_LESS2,
  },
  loaderContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  containerBorder: {
    borderColor: Color.primary,
    borderBottomWidth: 1,
    borderTopWidth: 1,
    paddingVertical: Style.PADDING_LESS8,
    paddingHorizontal: Style.PADDING_LESS5,
  },
});
