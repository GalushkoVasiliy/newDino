import {Platform, StyleSheet} from 'react-native';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';

const height     = Style.NAV_BAR_HEIGHT;
const paddingTop = Style.NAV_BAR_STATUS_HEIGHT;
const connectivityStyle = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: {
        paddingTop: paddingTop,
      }
    }),
    backgroundColor: Color.error,
  },
  containerContent: {
    height: height,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.error,
  },
});

export {connectivityStyle};