import React from 'react';
import { View } from 'react-native';
import { CleanFiltersButton } from 'modules/myAccount/dinitosAccumulation/components';
import { strings } from 'resources/locales/i18n';

export const CleandAndWipeButtons = ({
  startDateValue,
  endDateValue,
  isFilteredByDate,
  onWipeFilter = () => {},
  onClearValues = () => {},
}) => {
  return (
    <View>
      {startDateValue || endDateValue ? (
        <CleanFiltersButton
          buttonText={strings('dinitosAccumulation.filters.buttons.clearDates')}
          onWipeFilters={onClearValues}
        />
      ) : null}

      {isFilteredByDate && (
        <CleanFiltersButton
          buttonText={strings(
            'dinitosAccumulation.filters.buttons.deleteDatesFilter',
          )}
          onWipeFilters={onWipeFilter}
        />
      )}
    </View>
  );
};
