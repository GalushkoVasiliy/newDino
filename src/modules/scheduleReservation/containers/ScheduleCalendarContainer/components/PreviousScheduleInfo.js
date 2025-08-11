import React from 'react';
import { View } from 'react-native';
import { DinoSpacer, DinoText } from '../../../../../components';
import { styles } from '../ScheduleCalendarContainer.style';
import Color from '../../../../../resources/values/Color';
import { strings } from '../../../../../resources/locales/i18n';

export const PreviousScheduleInfo = props => {
  const {
    blackFridayStore,
    scheduleReservation,
    scheduleSelect,
    scheduleType,
    shippingMethod,
  } = props;

  if (
    scheduleReservation === undefined ||
    scheduleSelect === undefined ||
    scheduleType !== shippingMethod
  ) {
    return null;
  }

  const date = scheduleSelect.date;
  const timeStart = scheduleSelect.start_time;
  const timeStop = scheduleSelect.end_time;
  return (
    <>
      <View
        style={[
          styles.containerInfoReservation,
          {
            backgroundColor: blackFridayStore
              ? Color.orangeBlackFriday
              : Color.second,
          },
        ]}>
        <DinoText color={Color.white}>
          {strings('scheduleReservation.infoReservation', {
            date: date,
            timeStart: timeStart,
            timeStop: timeStop,
          })}
        </DinoText>
      </View>
      <DinoSpacer />
    </>
  );
};
