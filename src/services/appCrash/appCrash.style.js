import {StyleSheet} from 'react-native';
import {buttonHeight, Style} from 'resources/styles';
import Color from '../../resources/values/Color';

const buttonWidth = Style.DEVICE_WIDTH / 1.2;
const logoSize    = 100;
const appCrashStyle = StyleSheet.create({
  button: {
    width: buttonWidth,
    height: buttonHeight,
    overflow: 'hidden',
    borderColor: Color.primary
  },
  containerButton: {
    padding: Style.PADDING
  },
  containerError: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Color.white,
  },
  containerErrorHeader: {
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING
  },
  imageLogo: {
    width: '80%',
    height: logoSize,
  },
  textCrash: {
    paddingTop: Style.PADDING_LESS5
  },
  textCrashMessage: {
    padding: Style.PADDING
  }
});

export { appCrashStyle };