import React from 'react';
import { FlatList, View } from 'react-native';
import {
  getFindElement,
  getHeaderCalendar,
} from '../../../../ManagerScheduleReservation';
import DayItem from './DayItem';

export const DaysAvailableList = props => {
  const { dataSchedule, selectDay, blackFridayStore, onPressDay } = props;
  const daysSchedule = getHeaderCalendar(dataSchedule);
  let isFind = false;

  if (selectDay !== undefined && selectDay !== '') {
    isFind = getFindElement(dataSchedule, selectDay);
  }

  return (
    <FlatList
      columnWrapperStyle={{ gap: 10 }}
      data={daysSchedule}
      numColumns={5}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <DayItem
          key={`select-day-${index}`}
          item={item}
          index={index}
          isFind={isFind}
          onPressDay={onPressDay}
          selectDay={selectDay}
          blackFridayStore={blackFridayStore}
        />
      )}
    />
  );
};
