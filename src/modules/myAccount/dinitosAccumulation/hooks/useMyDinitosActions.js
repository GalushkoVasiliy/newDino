export const useMyDinitosActions = props => {
  const _setDatesModalIsOpen = value => {
    props?.setMyDinitosState({ prop: 'isDatesModalOpen', value });
    return;
  };

  const _setFiltersModalIsOpen = value => {
    props?.setMyDinitosState({ prop: 'isFiltersModalOpen', value });
  };

  const _setDataState = (prop, value) => {
    props?.setMyDinitosState({ prop, value });
  };

  const _getAllDinitosData = async () => {
    Promise.all([
      props?.apiGetTotalDinitos(),
      props?.apiGetDinitiosAboutToExpire(),
      props?.apiGetHistoryDinitosTable(),
    ]);
  };

  const _getHistoryContainerReducer = () => {
    const {
      dinitosTotal,
      isDatesModalOpen,
      isFiltersModalOpen,
      isFilteredByDate,
      isFilteredByType,
      isLoadingHistoryTableData,
      historyTableData,
      filteredHistory,
      filterDinitosHistory,
      startDateFilter,
      endDateFilter,
      currentFilter,
      textDinitosHistory,
    } = props;

    return {
      dinitosTotal,
      isDatesModalOpen,
      isFiltersModalOpen,
      isFilteredByDate,
      isFilteredByType,
      isLoadingHistoryTableData,
      historyTableData,
      filteredHistory,
      filterDinitosHistory,
      startDateFilter,
      endDateFilter,
      currentFilter,
      textDinitosHistory,
    };
  };

  const _setCmsState = (prop, value) => {
    props?.setCmsState({ prop, value });
  };
  return {
    _setDatesModalIsOpen,
    _setFiltersModalIsOpen,
    _setDataState,
    _getAllDinitosData,
    _getHistoryContainerReducer,
    _setCmsState,
  };
};
