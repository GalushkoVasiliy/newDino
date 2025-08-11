import Types from './Types';

const INITIAL_STATE = {
  data: [],
  dataOriginal: [],
  dataParent: [],
  showCategories:[],
  isLoading: false,
  title: '',
  secondLevelCategories: false,
  idCategorySelect: '',
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_CATEGORIES:
      return { ...state, data: [], dataParent: [] };


    /** CATEGORIES **/
    case Types.CATEGORIES_SUCCESS:
      let showCategories = new Array(action.payload.length);

      for( let i = 0 ; i < action.payload.length; i++){
        showCategories[i] = false;
      }

      const categories = action.payload;

      /*
      categories.sort((a, b) => {
        if(a.name < b.name) return -1;
        if(a.name > b.name) return 1;
        return 0;
      });
      */

      categories.map((item) => {
        item.children.sort((a, b) => {
          if(a.name < b.name) return -1;
          if(a.name > b.name) return 1;
          return 0;
        });
      });

      categories.map((item) => {
        item.children.map((subItem) =>{
          subItem.children.sort((a, b) => {
            if(a.name < b.name) return -1;
            if(a.name > b.name) return 1;
            return 0;
          });
        })
      });

      return {
        ...state,
        data:             categories,
        dataOriginal:     categories,
        showCategories:   showCategories,
        idCategorySelect: '',
        title:            '',
        secondLevelCategories: false,

      };

    /** UPDATE STATE **/
    case Types.SET_LOADING_CATEGORIES:
      return { ...state, isLoading: action.payload };

    case Types.SET_ID_SELECT_CATEGORIES:
      return { ...state, idCategorySelect: action.payload };

    case Types.SET_DATA_CATEGORIES:
      return { ...state,
        data:       action.payload.object,
        dataParent: state.data,
        title:      action.payload.name,
        secondLevelCategories: true,
      };

      case Types.SET_DATA_PARENT_CATEGORIES:
        return {
          ...INITIAL_STATE,
          idCategorySelect: state.idCategorySelect,
          data:             state.dataParent,
          dataOriginal:     state.dataOriginal
        };

    case Types.SET_SHOW_CATEGORIES:
      const array = state.showCategories.slice();
      array.map((value, index)=>{
        if (index === action.payload ){
          array[index] = !state.showCategories[index];
        } else {
          array[index] = false;
        }
      });

      return {
        ...state,
        showCategories: array,
      };

    default:
      return state;
  }
};


