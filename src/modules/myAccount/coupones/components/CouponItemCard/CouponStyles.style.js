import { StyleSheet } from 'react-native';
import { Style } from '../../../../../resources/styles';
import Color from '../../../../../resources/values/Color';

export const styles = StyleSheet.create({
  balanceBadge: {
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    position: 'absolute',
    top: 12,
    paddingHorizontal: Style.PADDING_LESS1,
    paddingVertical: Style.PADDING_LESS3,
    backgroundColor: 'white',
    marginLeft: Style.PADDING,
    alignItems: 'center',
    minWidth: 100,
    zIndex: 4,
    transform: [{ translateY: -40 }],
  },
  containerItem: {
    flex: 1,
    minHeight: 260,
    marginLeft: Style.PADDING,
    marginRight: Style.PADDING,
    paddingBottom: Style.PADDING_LESS5,
    borderWidth: 0.5,
    borderColor: Color.gray,
  },
  image: {
    width: '100%',
    minHeight: 168,
  },
  realmBadge: {
    position: 'absolute',
    right: 0,
    paddingHorizontal: Style.PADDING_LESS4,
    paddingVertical: Style.PADDING_LESS2,
    marginTop: Style.PADDING,
    backgroundColor: 'rgb(77,77,77)',
    alignItems: 'center',
    zIndex: 4,
    elevation: 4,
  },
  couponContenStyle: {
    flex: 1,
    paddingHorizontal: Style.PADDING,
  },
  titleAndIconContainer: {
    flexDirection: 'row',
    zIndex: 5,
    alignItems: 'center',
  },
  titleStyle: {
    flex: 1,
    paddingVertical: Style.PADDING_LESS5,
  },
});
