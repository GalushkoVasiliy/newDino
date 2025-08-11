import Types from './Types';

const INITIAL_STATE = {
  isLoadingNews: false,
  dataNews: '',
  dataNewsParent: '',
  dataNewsDetails: {},
  dataNewsFilter: [],
  idSelectNews: ''
};

export default (state = INITIAL_STATE, action) => {

  const newsFilter = [];
  const newsFilterLabel = [];

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_NEWS:
      return { ...INITIAL_STATE };

    case Types.CLEAR_DATA_NEWS_DETAIL:
      return { ...state, dataNewsDetails: {} };


    /** NEWS **/
    case Types.GET_LIST_NEWS_SUCCESS:

      action.payload.posts.map((item, index) => {
        item.categories.map((itemFilter) => {
          if (!newsFilterLabel.includes(itemFilter && itemFilter.trim().length !== 0 )){
            newsFilter.push({ label: itemFilter, enable: false, category_id: index });
            newsFilterLabel.push(itemFilter);
          }
        })
      });

      return {
        ...state,
        dataNews: action.payload.posts,
        dataNewsParent: action.payload.posts,
        dataNewsFilter: newsFilter
      };

    case Types.GET_NEWS_DETAILS_SUCCESS:
      return { ...state, dataNewsDetails: action.payload };


    /** UPDATE STATE **/
    case Types.SET_DATA_NEWS:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_NEWS:
      return { ...state, isLoadingNews: action.payload };

    case Types.UPDATE_DATA_NEWS_FILTER: {
      return {
        ...state,
        dataNewsFilter: state.dataNewsFilter.map((data) => {
          if (data.category_id === action.payload.item.category_id){
            data.enable = !data.enable;
          } else {
            data.enable = false;
          }
          return {...data}
        })
      };
    }

    case Types.UNCHECK_DATA_NEWS_FILTER: {
      return {
        ...state,
        dataNews: state.dataNewsParent,
        dataNewsFilter: state.dataNewsFilter.map((data) => {
          if (data.enable) {
            data.enable = false;
          }
          return {...data}
        })
      };
    }

    default:
      return state;
  }
};