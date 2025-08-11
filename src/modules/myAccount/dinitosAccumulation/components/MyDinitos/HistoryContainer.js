import React from 'react';
import { DinoSpacer, DinoText } from 'components';
import { FilterContainer } from './FilterContainer';
import { CleanFiltersButton } from './CleanFiltersButton';
import { Table } from './HistoryTable';
import { strings } from 'resources/locales/i18n';

export const HistoryContainer = ({
  isDatesModalOpen,
  isFiltersModalOpen,
  isFilteredByDate,
  isFilteredByType,
  isLoadingHistoryTableData,
  historyTableData = [],
  filteredHistory = [],
  filterDinitosHistory = [],
  currentFilter = '',
  startDateFilter = '',
  endDateFilter = '',
  textDinitosHistory,
  _setDatesModalIsOpen = () => {},
  _setFiltersModalIsOpen = () => {},
  _setDataState = () => {},
  _filterDataByRange = () => {},
  _filterByDinitosType = () => {},
  _onWipeDatesFilter = () => {},
  _onWipeTypeFilter = () => {},
  _onWipeFilters = () => {},
  _onRefreshTable = () => {},
  _onUpdateCurrentFilter = () => {},
  _onApplyBothFilters = () => {},
  _onClearDateValues = () => {},
}) => {
  const isHistoryFiltered = isFilteredByDate || isFilteredByType;
  return !isLoadingHistoryTableData && !historyTableData?.length ? (
    <DinoText>{textDinitosHistory?.empty_history_text}</DinoText>
  ) : (
    <>
      <FilterContainer
        isDatesModalOpen={isDatesModalOpen}
        isFiltersModalOpen={isFiltersModalOpen}
        startDateFilter={startDateFilter}
        endDateFilter={endDateFilter}
        currentFilter={currentFilter}
        filterDinitosHistory={filterDinitosHistory}
        isFilteredByDate={isFilteredByDate}
        isFilteredByType={isFilteredByType}
        setDatesModalIsOpen={_setDatesModalIsOpen}
        setFiltersModalIsOpen={_setFiltersModalIsOpen}
        setDataState={_setDataState}
        applyDatesFilter={_filterDataByRange}
        applyTypeFilter={_filterByDinitosType}
        onWipeDatesFilter={_onWipeDatesFilter}
        onWipeTypeFilter={_onWipeTypeFilter}
        onUpdateCurrentFilter={_onUpdateCurrentFilter}
        onApplyBothFilters={_onApplyBothFilters}
        onClearDateValues={_onClearDateValues}
      />
      <DinoSpacer />

      {isHistoryFiltered ? (
        <CleanFiltersButton
          buttonText={strings('dinitosAccumulation.filters.buttons.delete')}
          onWipeFilters={_onWipeFilters}
        />
      ) : null}

      {/* Dinitos History Table */}
      <Table
        tableData={isHistoryFiltered ? filteredHistory : historyTableData}
        loadingRefresh={isLoadingHistoryTableData}
        onRefreshTable={_onRefreshTable}
        isHistoryFiltered={isHistoryFiltered}
      />
    </>
  );
};
