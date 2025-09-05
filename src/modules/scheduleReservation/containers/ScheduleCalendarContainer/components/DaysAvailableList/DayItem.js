import React, { useMemo } from 'react';
import { Buttons } from '../../../../../../resources/styles';
import Color from '../../../../../../resources/values/Color';
import { TouchableOpacity } from 'react-native';
import { DinoText } from '../../../../../../components';
import { styles } from '../../ScheduleCalendarContainer.style';

const DayItem = ({
  blackFridayStore,
  onPressDay,
  selectDay,
  item,
  isFind,
  index,
}) => {
  const isSelected = useMemo(() => {
    if (selectDay === undefined) return false;
    return item.date === selectDay.date && isFind;
  }, [item.date, selectDay, isFind]);

  const { buttonStyle, textStyle } = useMemo(() => {
    const baseStyles = {
      buttonStyle: isSelected ? Buttons.buttonPrimary : Buttons.buttonWhitePrimaryBorder,
      textStyle: isSelected ? Color.white : Color.primary,
    };

    if (blackFridayStore) {
      return {
        buttonStyle: isSelected ? Buttons.buttonPrimaryBlackFriday : Buttons.buttonWhiteBlackBorder,
        textStyle: Color.black,
      };
    }

    return baseStyles;
  }, [isSelected, blackFridayStore]);

  const buttonStyles = useMemo(() => [
    buttonStyle,
    styles.buttonDays
  ], [buttonStyle]);

  const dayText = useMemo(() => 
    item.date.substring(0, 2), 
    [item.date]
  );

  return (
    <TouchableOpacity
      style={[buttonStyles, isSelected && {backgroundColor: '#1C752C'}, {justifyContent: 'center', alignItems: 'center', paddingHorizontal: 10, width: '15%'}]}
      onPress={() => onPressDay(item, index)}
    >
      <DinoText color={textStyle} size="h5">
        {dayText}
      </DinoText>
    </TouchableOpacity>
  );
};

export default React.memo(DayItem);