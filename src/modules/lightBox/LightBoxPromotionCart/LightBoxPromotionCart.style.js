import { StyleSheet } from 'react-native';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const iconSize = Style.ICON_SIZE;
export const styles = StyleSheet.create({
  buttonClose: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: Color.second,
  },
  container: {
    flex: 1,
    backgroundColor: Color.white,
    justifyContent: 'flex-start',
    padding: Style.PADDING_LESS8,
  },
  containerContent: {
    flex: 1,
    padding: Style.PADDING_LESS4,
  },
  containerItem: {
    flexDirection: 'row',
    paddingBottom: Style.PADDING_LESS5,
    paddingTop: Style.PADDING_LESS5,
    borderBottomWidth: 1,
    borderColor: Color.grayLineSoft,
  },
  containerSafeArea: {
    height: Style.DEVICE_HEIGHT,
    backgroundColor: Color.white,
  },
  totalDiscountsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  headerBoxContainer: {
    flexDirection: 'row',
  },
  headerLeftComponent: {
    flex: 0.1,
  },
  headerRightComponent: {
    flex: 0.9,
  },
  promotionItemStyles: {
    flex: 1,
  },
});
