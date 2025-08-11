import React from 'react';
import { View } from 'react-native';
import { FilterComponent } from './FilterComponent';
import { styles } from 'modules/myAccount/dinitosAccumulation/styles';
import { DatesFromToModal, FilterTypeModal, ModalContainer } from './modals';
import { strings } from 'resources/locales/i18n';
import {
  dinitosNameByType,
  dinitosType,
} from 'modules/myAccount/dinitosAccumulation/utils';

export const FilterContainer = ({
  setDataState = () => {},
  setDatesModalIsOpen = () => {},
  setFiltersModalIsOpen = () => {},
  applyDatesFilter = () => {},
  applyTypeFilter = () => {},
  onWipeDatesFilter = () => {},
  onWipeTypeFilter = () => {},
  onUpdateCurrentFilter = () => {},
  onApplyBothFilters = () => {},
  onClearDateValues = () => {},
  isDatesModalOpen = false,
  isFiltersModalOpen = false,
  isFilteredByDate = false,
  isFilteredByType = false,
  endDateFilter,
  startDateFilter,
  filterDinitosHistory = [],
  currentFilter = '',
}) => {
  return (
    <View style={styles.filterContainerStyle}>
      <FilterComponent
        onPressFilter={() => setDatesModalIsOpen(true)}
        filterName={strings('dinitosAccumulation.filters.buttons.dateFilter')}
        fullWidth={!filterDinitosHistory?.length}
        isActive={isFilteredByDate && endDateFilter && startDateFilter}
      />
      {Boolean(filterDinitosHistory?.length) && (
        <FilterComponent
          onPressFilter={() => setFiltersModalIsOpen(true)}
          filterName={strings('dinitosAccumulation.filters.buttons.typeFilter')}
          isActive={
            isFilteredByType &&
            currentFilter !== dinitosNameByType[dinitosType.POSITION]
          }
        />
      )}
      {/* Date range filter */}
      <ModalContainer
        isModalOpen={isDatesModalOpen}
        onClose={() => setDatesModalIsOpen(false)}>
        <DatesFromToModal
          onClose={() => setDatesModalIsOpen(false)}
          onApplyFilter={
            isFilteredByType ? onApplyBothFilters : applyDatesFilter
          }
          isFilteredByDate={isFilteredByDate}
          endDateValue={endDateFilter}
          startDateValue={startDateFilter}
          setDataState={setDataState}
          onWipeFilter={onWipeDatesFilter}
          onClearDateValues={onClearDateValues}
        />
      </ModalContainer>

      {/* Filter type */}
      <ModalContainer
        isModalOpen={isFiltersModalOpen}
        onClose={() => setFiltersModalIsOpen(false)}>
        <FilterTypeModal
          filterDinitosHistory={filterDinitosHistory}
          onApplyFilter={
            isFilteredByDate ? onApplyBothFilters : applyTypeFilter
          }
          onClose={() => setFiltersModalIsOpen(false)}
          onWipeFilter={onWipeTypeFilter}
          currentFilter={currentFilter}
          onUpdateCurrentFilter={onUpdateCurrentFilter}
          isFilteredByType={isFilteredByType}
        />
      </ModalContainer>
    </View>
  );
};
