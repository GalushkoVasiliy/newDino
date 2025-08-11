import * as Types from './Types';
import React from 'react';

const INITIAL_STATE = {
  checkBoxRate: [],
  comments: [],
  dataRating: [],
  dataRatingResult: [],
  error: null,
  isLoading: false,
  isLoadingButton: false
};

export default (state = INITIAL_STATE, action) => {

  switch (action.type) {

    /** CLEAR DATA **/
    case Types.CLEAR_DATA_RATING:
      return { ...state, ...INITIAL_STATE };


    /** RATING PURCHASE **/
    case Types.RATING_DATA_FAILED:
      return { ...state, error: action.payload };

    case Types.RATING_DATA_SUCCESS:
      const response       = action.payload.questions;
      const responseSorted = response && response.length > 0 ? response.sort((a, b) => a.sort_order - b.sort_order) : response;
      const emptyArray     = [...Array(response.length).fill().map((v, i) => '')];

      return {
        ...state,
        dataRating:   responseSorted,
        checkBoxRate: emptyArray, // Init array with N empty('') positions
        comments:     emptyArray  // Init array with N empty('') positions
      };

    case Types.RATING_RESULT_SUCCESS:

      return {
        ...state,
        dataRatingResult: action.payload.question_results
      };

    case Types.RATING_PURCHASE_FAILED:
      return { ...state, error: action.payload };

    case Types.RATING_PURCHASE_SUCCESS:
      return { ...state };


    /** UPDATE STATE **/
    case Types.SET_LOADING_RATING:
      return { ...state, [action.payload.prop]: action.payload.value };

    case Types.SET_RATING_ARRAY_STATE:
      const prop  = [action.payload.prop];
      const value = action.payload.value;
      const page  = action.payload.page;
      let result  = [];

      // Update value into array
      result = state[prop].map((item, index) => {
        return (index === page) ? value : item;
      });

      return { ...state, [prop]: result };


    case Types.SET_RATING_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };


    default:
      return state;
  }
}
