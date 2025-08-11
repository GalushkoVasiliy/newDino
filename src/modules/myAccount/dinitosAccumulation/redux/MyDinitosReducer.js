import { ActionsType } from './ActionsType';

const INIT_STATE = {
  isDatesModalOpen: false,
  isFiltersModalOpen: false,
  isFilteredByDate: false,
  isFilteredByType: false,
  currentFilter: 'position',
  filteredHistory: [],
  startDateFilter: '',
  endDateFilter: '',
  dinitosTotal: '',
  historyTableData: [],
  aboutToExpireData: null,
  isLoadingDinitosTotal: false,
  isLoadingHistoryTableData: false,
  isLoadingAboutToExpireData: false,
  errorDinitosTotal: null,
  errorHistoryTableData: null,
  errorAboutToExpireData: null,
};

export default (state = INIT_STATE, action) => {
  switch (action.type) {
    case ActionsType.GET_DINITOS_TOTAL_ERROR:
      return { ...state, errorDinitosTotal: action.payload };
    case ActionsType.GET_HISTORY_TABLE_DATA_ERROR:
      return { ...state, errorHistoryTableData: action.payload };
    case ActionsType.GET_DINITOS_ABOUT_TO_EXPIRE_ERROR:
      return { ...state, errorAboutToExpireData: action.payload };

    case ActionsType.GET_DINITOS_TOTAL_SUCCESS:
      return { ...state, dinitosTotal: action.payload.dinitos };

    case ActionsType.GET_HISTORY_TABLE_DATA_SUCCESS: {
      return { ...state, historyTableData: action.payload.items || [] };
    }
    case ActionsType.GET_DINITOS_ABOUT_TO_EXPIRE_SUCCESS:
      return { ...state, aboutToExpireData: action.payload.packages };

    case ActionsType.SET_DATES_MODAL_OPEN:
      return { ...state, isDatesModalOpen: action.payload };

    case ActionsType.SET_FILTERS_MODAL_OPEN:
      return { ...state, isFiltersModalOpen: action.payload };

    case ActionsType.SET_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
