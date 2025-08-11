import React from 'react';
import { View } from 'react-native';
import { DinoButton, DinoSpacer, SimpleCheckbox } from 'components';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { CleanFiltersButton } from '../../CleanFiltersButton';
import { strings } from 'resources/locales/i18n';
import {
  dinitosNameByType,
  dinitosType,
} from 'modules/myAccount/dinitosAccumulation/utils';

export const FilterTypeModal = ({
  filterDinitosHistory,
  currentFilter = '',
  isFilteredByType,
  onApplyFilter = () => {},
  onClose = () => {},
  onUpdateCurrentFilter = () => {},
  onWipeFilter = () => {},
}) => {
  const isCurrentFilterPosition =
    currentFilter === dinitosNameByType[dinitosType.POSITION];
  return (
    filterDinitosHistory?.length && (
      <View style={styles.datesFilterContainer}>
        <View style={styles.filterContainerOptions}>
          {filterDinitosHistory.map(filter => (
            <View key={filter?.title_custom}>
              <SimpleCheckbox
                isActive={currentFilter === filter?.title_native}
                title={filter?.title_custom}
                onPressCheckbox={() => onUpdateCurrentFilter(filter)}
              />
              <DinoSpacer />
            </View>
          ))}
          {isFilteredByType && !isCurrentFilterPosition && (
            <>
              <DinoSpacer />
              <CleanFiltersButton
                buttonText={strings(
                  'dinitosAccumulation.filters.buttons.clearType',
                )}
                onWipeFilters={() => {
                  onWipeFilter();
                  onClose();
                }}
              />
            </>
          )}
        </View>
        <View style={styles.datesFilterButtonContainer}>
          <DinoButton
            fullWidth={false}
            disabled={!currentFilter}
            buttonText={'Continuar'}
            type="outlined"
            onPress={() => {
              onApplyFilter();
              onClose();
            }}
          />
        </View>
      </View>
    )
  );
};
