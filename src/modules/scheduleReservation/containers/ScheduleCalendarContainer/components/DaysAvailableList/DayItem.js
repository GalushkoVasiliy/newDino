import React from 'react';
import { Buttons } from '../../../../../../resources/styles';
import Color from '../../../../../../resources/values/Color';
import { Button } from 'react-native-elements';
import { DinoText } from '../../../../../../components';
import { styles } from '../../ScheduleCalendarContainer.style';

export const DayItem = ({
  blackFridayStore,
  onPressDay,
  selectDay,
  item,
  isFind,
  index,
}) => {
  let isSelect = false;

  if (selectDay !== undefined) {
    isSelect = item.date === selectDay.date && isFind;
  }

  let buttonStyle = isSelect
    ? Buttons.buttonPrimary
    : Buttons.buttonWhitePrimaryBorder;
  let textStyle = isSelect ? Color.white : Color.primary;

  if (blackFridayStore) {
    buttonStyle = isSelect
      ? Buttons.buttonPrimaryBlackFriday
      : Buttons.buttonWhiteBlackBorder;
    textStyle = isSelect ? Color.black : Color.black;
  }

  return (
    <Button
      title={
        <DinoText color={textStyle} size="h5">
          {item.date.substring(0, 2)}
        </DinoText>
      }
      containerViewStyle={styles.containerButtonDay}
      buttonStyle={[buttonStyle, styles.buttonDays]}
      color={textStyle}
      onPress={() => onPressDay(item, index)}
    />
  );
};
