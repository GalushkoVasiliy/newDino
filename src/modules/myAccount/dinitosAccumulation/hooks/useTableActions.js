import {
  dinitosNameByType,
  dinitosType,
  filterArrayByDateRange,
  filterArrayByType,
} from '../utils';

export const useTableActions = props => {
  const _filterDataByRange = (arrayToFilterProp = []) => {
    const historyTableData = props?.historyTableData;
    const arrayToFilter = arrayToFilterProp?.length
      ? arrayToFilterProp
      : historyTableData;

    const startDateFilter = props?.startDateFilter;
    const endDateFilter = props?.endDateFilter;

    let newArray = [];

    if (!arrayToFilter?.length) {
      return [];
    }
    if (!startDateFilter || !endDateFilter) {
      return [];
    }

    props?.setMyDinitosState({ prop: 'isFilteredByDate', value: true });

    newArray = filterArrayByDateRange({
      arrayToFilter,
      endDateFilter,
      startDateFilter,
    });

    console.log({ newArray });

    if (!arrayToFilterProp?.length) {
      props?.setMyDinitosState({
        prop: 'filteredHistory',
        value: newArray,
      });
    }

    return newArray;
  };

  const _filterByDinitosType = (arrayToFilterProp = []) => {
    const historyTableData = props?.historyTableData;
    const arrayToFilter = arrayToFilterProp?.length
      ? arrayToFilterProp
      : historyTableData;
    const activeFilter = props?.currentFilter;

    let newArray = [];

    if (!arrayToFilter?.length || !activeFilter) {
      return [];
    }

    props?.setMyDinitosState({
      prop: 'isFilteredByType',
      value: activeFilter !== dinitosNameByType[dinitosType.POSITION],
    });

    newArray = filterArrayByType({ arrayToFilter, activeFilter });

    if (!arrayToFilterProp?.length) {
      props?.setMyDinitosState({
        prop: 'filteredHistory',
        value: newArray,
      });
    }

    return newArray;
  };

  const _onApplyBothFilters = () => {
    const historyTableData = props?.historyTableData;

    const filteredByDate = _filterDataByRange(historyTableData);
    const filteredByType = _filterByDinitosType(filteredByDate);

    props?.setMyDinitosState({
      prop: 'filteredHistory',
      value: filteredByType,
    });
  };

  const clearDates = () => {
    props?.setMyDinitosState({ prop: 'startDateFilter', value: '' });
    props?.setMyDinitosState({ prop: 'endDateFilter', value: '' });
    props?.setMyDinitosState({ prop: 'isFilteredByDate', value: false });
  };

  const resetType = () => {
    props?.setMyDinitosState({ prop: 'currentFilter', value: 'position' });
    props?.setMyDinitosState({ prop: 'isFilteredByType', value: false });
  };

  const _onWipeDatesFilter = () => {
    clearDates();

    let newArray = props?.historyTableData;

    if (props?.isFilteredByType) {
      newArray = _filterByDinitosType(props?.historyTableData);
    }

    props?.setMyDinitosState({
      prop: 'filteredHistory',
      value: newArray,
    });
  };

  const _onWipeTypeFilter = () => {
    resetType();
    let newArray = props?.historyTableData;

    if (props?.isFilteredByDate) {
      newArray = _filterDataByRange(props?.historyTableData);
    }

    props?.setMyDinitosState({
      prop: 'filteredHistory',
      value: newArray,
    });
  };

  const _onWipeFilters = () => {
    props?.setMyDinitosState({ prop: 'isFilteredByDate', value: false });
    props?.setMyDinitosState({ prop: 'isFilteredByType', value: false });
    props?.setMyDinitosState({ prop: 'filteredByType', value: [] });
    props?.setMyDinitosState({ prop: 'filteredByDate', value: [] });
    props?.setMyDinitosState({ prop: 'filteredHistory', value: [] });
    clearDates();
    resetType();
  };

  const _onRefreshTable = async () => {
    _onWipeFilters();
    await props?.apiGetHistoryDinitosTable();
  };

  const _onUpdateCurrentFilter = (filter = {}) => {
    props?.setMyDinitosState({
      prop: 'currentFilter',
      value: filter?.title_native,
    });
    return;
  };

  return {
    _filterDataByRange,
    _filterByDinitosType,
    _onWipeDatesFilter,
    _onWipeTypeFilter,
    _onWipeFilters,
    _onRefreshTable,
    _onUpdateCurrentFilter,
    _onApplyBothFilters,
    _onClearDateValues: clearDates,
  };
};
