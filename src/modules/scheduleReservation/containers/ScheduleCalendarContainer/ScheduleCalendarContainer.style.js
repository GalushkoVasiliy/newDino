import { StyleSheet } from 'react-native';
import { ButtonSize, Style } from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';

const sizeButton = ButtonSize.BUTTON_50;
const widthCalendarDays = Style.CALENDAR_DAYS;
const widthCalendarHours = Style.CALENDAR_HOURS;
const borderRadius = 5;

export const styles = StyleSheet.create({
  buttonDays: {
    width: '100%',
    height: sizeButton,
    marginTop: 0,
  },
  buttonHours: {
    minHeight: sizeButton,
    marginTop: 0,
    borderRadius: borderRadius,
  },
  container: {
    flex: 1,
  },
  containerButtonDay: {
    width: widthCalendarDays,
    marginTop: 2,
    marginBottom: 2,
    marginLeft: 2,
    marginRight: 2,
  },
  containerButtonHours: {
    width: widthCalendarHours,
    marginTop: 2,
    marginBottom: 2,
    marginLeft: 2,
    marginRight: 2,
  },
  containerInfoReservation: {
    padding: Style.PADDING_LESS5,
    backgroundColor: Color.second,
    borderRadius: 5,
  },
  buttonWhitePrimaryBorder: {
    borderColor: Color.primary,
    backgroundColor: Color.white,
    borderWidth: 2,
  },
  buttonPrimary: {
    borderRadius: borderRadius,
    backgroundColor: Color.primary,
    borderWidth: 2,
    borderColor: Color.primary,
  },
  buttonPrimaryBlackFriday: {
    borderRadius: borderRadius,
    borderColor: Color.orangeBlackFriday,
    backgroundColor: Color.orangeBlackFriday,
  },
  buttonWhiteBlackBorder: {
    borderWidth: 2,
    borderRadius: borderRadius,
    borderColor: Color.black,
    backgroundColor: Color.white,
  },
  customButtonHourText: {
    marginTop: 5,
  },
  customButtonHourTextContainer: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
