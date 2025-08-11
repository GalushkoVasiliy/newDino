import { StyleSheet } from 'react-native';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';

const height = 100;
export const paymentStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerCheckBox: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 0,
  },
  containerData: {
    flex: 0.85,
    flexDirection: 'column',
    justifyContent: 'center',
    marginBottom: Style.PADDING_LESS4,
  },
  containerItem: {
    height: height,
    flexDirection: 'column',
    justifyContent: 'center',
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
    marginBottom: Style.PADDING_LESS4,
  },
  containerRow: {
    flexDirection: 'row',
  },
  containerTextTPV: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    margin: Style.PADDING5,
  },
  text: {
    color: Color.gray,
  },
  checkoutBox: { marginTop: 0 },
  formCardPayTpv: { borderBottomWidth: 0, marginTop: Style.PADDING },
  newCardResys: {
    backgroundColor: 'blue',
    borderBottomWidth: 0,
  },
  newCardPaytpv: { borderBottomWidth: 0, marginTop: 0 },
  webView: { flex: 1, height: 800 },
  loaderContainer: { flex: 1, height: 200 },
});
