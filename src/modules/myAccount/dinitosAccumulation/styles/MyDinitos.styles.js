import { StyleSheet } from 'react-native';
import Color from '../../../../resources/values/Color';
import { Style } from '../../../../resources/styles';

const icon = Style.ICON_SIZE / 1.5;

export const styles = StyleSheet.create({
  imageIcon: {
    width: icon,
    height: icon,
  },
  filterComponentStyle: {
    paddingHorizontal: Style.PADDING,
  },
  filterContainerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  datesFilterContainer: {
    flex: 1,
  },
  datesInputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  datesInputValuesContainer: {
    flex: 4,
  },
  datesInputWidth: {
    width: '45%',
  },
  datesFilterButtonContainer: {
    flex: 1,
    width: '50%',
  },
  tableContainer: { flex: 1 },
  tableHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tableRowContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tableRowLeft: { width: '50%' },
  tableRowRight: {
    alignItems: 'flex-end',
    width: '50%',
    justifyContent: 'space-between',
  },
  strikeText: {
    textDecorationLine: 'line-through',
    textDecorationStyle: 'solid',
  },
  cleanFilterIconSize: {
    width: 12,
    height: 10,
  },
  boxChecked: {
    height: 20,
    width: 20,
    borderRadius: 2,
    backgroundColor: Color.primary,
  },
  boxUnchecked: {
    height: 20,
    width: 20,
    borderRadius: 2,
    borderWidth: 2,
    borderColor: Color.primary,
  },
  filterBoxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterContainerOptions: {
    flex: 4,
  },
  loaderContent: {
    height: '10%',
  },
  loaderTable: {
    height: '40%',
  },
});
