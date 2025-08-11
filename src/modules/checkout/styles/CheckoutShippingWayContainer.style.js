import { StyleSheet } from 'react-native';
import Color from 'resources/values/Color';
import { Style } from 'resources/styles';

const CHECK_BUTTON_HEIGHT = 60;
const ICON_SIZE = 20;
export const shippingWayStyles = StyleSheet.create({
  containerButton: {
    flex: 1,
    height: CHECK_BUTTON_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: Color.grayButton,
    width: '100%',
    flexDirection: 'row',
  },
  containerCheckBox: {
    flex: 0.2,
    marginRight: 0,
  },
  containerGrouped: {
    width: '100%',
  },
  containerGroupedCheckBox: {
    flexDirection: 'row',
  },
  containerImage: {
    flex: 0.2,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  containerLine: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 5,
    marginBottom: 5,
  },
  image: {
    width: ICON_SIZE,
    height: ICON_SIZE,
  },
  line: {
    flex: 0.495,
    borderWidth: 0.5,
    borderColor: Color.grayLineSoft,
    marginTop: 12,
    marginBottom: 12,
  },
  lineFull: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: Color.grayLineSoft,
    marginTop: 12,
    marginBottom: 12,
  },
  lineText: {
    flex: 0.1,
    textAlign: 'center',
    color: Color.grayButton,
  },
  textCheckBox: {
    flex: 0.6,
    textAlign: 'center',
    marginHorizontal: Style.PADDING_LESS5,
  },
  checkboxMargin: {
    marginTop: 0,
  },
});
