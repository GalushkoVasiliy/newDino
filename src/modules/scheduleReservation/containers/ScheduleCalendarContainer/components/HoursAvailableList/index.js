import React from 'react';
import { FlatList } from 'react-native';
import {
  getFindElement,
  getHoursCell,
} from '../../../../ManagerScheduleReservation';
import HourItem from './HourItem';

export const HoursAvailableList = props => {
  const {
    dataSchedule,
    selectDay,
    blackFridayStore,
    onPressHours,
    selectHours,
    showShippingPrice,
    shippingGeneralPrice,
  } = props;

  if (selectDay === undefined || selectDay === '') {
    return null;
  }

  const elements = getFindElement(dataSchedule, selectDay);
  if (!elements) {
    return null;
  }

  const hoursSchedule = getHoursCell(dataSchedule, selectDay);
  return (
    <FlatList
      columnWrapperStyle={{ gap: 10 }}
      data={hoursSchedule}
      numColumns={2}
      keyExtractor={(item, index) => index.toString()}
      renderItem={({ item, index }) => (
        <HourItem
          key={`select-hour-${index}`}
          index={index}
          item={item}
          blackFridayStore={blackFridayStore}
          onPressHours={onPressHours}
          selectHours={selectHours}
          showShippingPrice={showShippingPrice}
          shippingGeneralPrice={shippingGeneralPrice}
        />
      )}
    />
  );
};
