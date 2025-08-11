import { filterSortArray, returnFilterArrayDefault } from './Filters';
import Types from './Types';

const INITIAL_STATE = {
  dataCategories: [],
  dataFilter: [],
  baseCustomDataOrder: [],
  dataBrand: [],
  dataOrder: filterSortArray,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** UPDATE STATE **/
    case Types.DELETE_DATA_FILTER:
      return {
        ...state,
        dataCategories: [],
        dataFilter: [],
        dataBrand: [],
        dataOrder: action?.payload?.length
          ? action.payload
          : returnFilterArrayDefault(INITIAL_STATE.dataOrder),
      };

    case Types.DELETE_DATA_FILTER_AND_BRAND:
      return {
        ...state,
        dataFilter: [],
        dataBrand: [],
        dataOrder: action?.payload?.length
          ? action.payload
          : returnFilterArrayDefault(INITIAL_STATE.dataOrder),
      };

    case Types.SET_DATA_BRAND_FILTER:
      return {
        ...state,
        dataBrand: action.payload,
      };

    case Types.SET_DATA_CATEGORIES_FILTER:
      return {
        ...state,
        dataCategories: action.payload,
      };

    case Types.SET_DATA_FILTER_FILTER:
      return {
        ...state,
        dataFilter: action.payload,
      };

    case Types.SET_DATA_ORDER_BY_CONFIG:
      return {
        ...state,
        baseCustomDataOrder: action.payload,
        dataOrder: action.payload,
      };

    case Types.UNCHECK_DATA_CATEGORIES_FILTER:
      return {
        ...state,
        dataCategories: state.dataCategories.map(data => {
          if (data.enable) {
            data.enable = false;
          }
          return { ...data };
        }),
      };

    case Types.UNCHECK_DATA_FILTER_FILTER:
      return {
        ...state,
        dataFilter: state.dataFilter.map(data => {
          if (data.enable) {
            data.enable = false;
          }
          return { ...data };
        }),
      };

    case Types.UNCHECK_DATA_BRAND_FILTER:
      return {
        ...state,
        dataBrand: state.dataBrand.map(data => {
          if (data.enable) {
            data.enable = false;
          }
          return { ...data };
        }),
      };

    case Types.UPDATE_DATA_BRAND_FILTER: //FILTER
      return {
        ...state,
        dataBrand: state.dataBrand.map(data => {
          if (data.value === action.payload.item.value) {
            data.enable = !data.enable;
          }
          return { ...data };
        }),
      };

    case Types.UPDATE_DATA_CATEGORIES_FILTER:
      return {
        ...state,
        dataCategories: state.dataCategories.map(data => {
          if (data.category_id === action.payload.item.category_id) {
            data.enable = !data.enable;
          } else {
            data.enable = false;
          }
          return { ...data };
        }),
      };

    case Types.UPDATE_DATA_FILTER_FILTER:
      return {
        ...state,
        dataFilter: state.dataFilter.map(data => {
          if (data.value === action.payload.item.value) {
            data.enable = !data.enable;
          }
          return { ...data };
        }),
      };

    case Types.UPDATE_DATA_FILTER_ORDER:
      return {
        ...state,
        dataOrder: state.dataOrder.map(data => {
          if (data.value === action.payload.item.value) {
            data.enable = true;
          } else {
            data.enable = false;
          }
          return { ...data };
        }),
      };

    case Types.UNCHECK_DATA_ORDER_FILTER:
      return {
        ...state,
        dataOrder: action?.payload?.length
          ? action.payload
          : returnFilterArrayDefault(INITIAL_STATE.dataOrder),
      };

    default:
      return state;
  }
};
