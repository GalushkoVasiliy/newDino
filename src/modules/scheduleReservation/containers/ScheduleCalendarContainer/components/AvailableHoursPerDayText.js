import React from 'react';
import { getFindElement } from '../../../ManagerScheduleReservation';
import { DinoSpacer, DinoText } from '../../../../../components';
import Color from '../../../../../resources/values/Color';
import { strings } from '../../../../../resources/locales/i18n';

export const AvailableHoursPerDayText = props => {
  const { dataSchedule, selectDay } = props;

  if (selectDay === undefined || selectDay === '') {
    return null;
  }

  const elements = getFindElement(dataSchedule, selectDay);
  if (!elements) {
    return null;
  }

  return (
    <>
      <DinoSpacer />
      <DinoText color={Color.gray} size="small">
        {strings('scheduleReservation.deliveriesAvailable', {
          date: selectDay.date,
        })}
      </DinoText>
      <DinoSpacer />
    </>
  );
};
