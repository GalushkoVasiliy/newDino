import Types from './Types';

const INITIAL_STATE = {
  isLoadingRecipes: false,
  dataRecipes: '',
  dataRecipesParent: '',
  dataRecipesDetails: {},
  dataRecipesFilter: [],
  idSelectRecipes: '',
};

export default (state = INITIAL_STATE, action) => {

  const recipesFilter = [];
  const recipesFilterLabel = [];

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_RECIPES:
      return { ...INITIAL_STATE };

    case Types.CLEAR_DATA_RECIPES_DETAIL:
      return { ...state, dataRecipesDetails: {} };

    /** Recipes **/
    case Types.GET_LIST_RECIPES_SUCCESS:

      action.payload.posts.map((item, index) => {
        item.categories.map((itemFilter) => {
          if (!recipesFilterLabel.includes(itemFilter) && itemFilter.trim().length !== 0 ){
            recipesFilter.push({ label: itemFilter, enable: false, category_id: index });
            recipesFilterLabel.push(itemFilter);
          }
        })
      });

      return {
        ...state,
        dataRecipes: action.payload.posts,
        dataRecipesParent: action.payload.posts,
        dataRecipesFilter: recipesFilter
      };

    case Types.GET_RECIPES_DETAILS_SUCCESS:
      return { ...state, dataRecipesDetails: action.payload };

    /** UPDATE STATE **/
    case Types.SET_DATA_RECIPES:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_LOADING_RECIPES:
      return { ...state, isLoadingRecipes: action.payload };

    case Types.SET_QUANTITY_STATE_RECIPES:
      let newState = {...state};
      //let items    = newState && newState.aaa ? newState.aaa : [];
      let items    = newState && newState.dataRecipesDetails && newState.dataRecipesDetails.recipe_products ? newState.dataRecipesDetails.recipe_products : [];
      let newItems = items.map((item) => {
        return (item.product_id === action.payload.productId)
          ?
          {
            ...item,
            qty: action.payload.quantity.toString(),
            row_total: parseFloat(parseFloat(item.numeric_price) * action.payload.quantity).toFixed(2).replace('.',',') + ' €'
          }
          : item;
      });

      return { ...state, dataRecipesDetails: {...newState.dataRecipesDetails, recipe_products: newItems} };
      //return { ...state, aaa: newItems};

    case Types.UPDATE_DATA_RECIPES_FILTER: {
      return {
        ...state,
        dataRecipesFilter: state.dataRecipesFilter.map((data) => {
          if (data.category_id === action.payload.item.category_id){
            data.enable = !data.enable;
          } else {
            data.enable = false;
          }
          return {...data}
        })
      };
    }

    case Types.UNCHECK_DATA_RECIPES_FILTER: {
      return {
        ...state,
        dataRecipes: state.dataRecipesParent,
        dataRecipesFilter: state.dataRecipesFilter.map((data) => {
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