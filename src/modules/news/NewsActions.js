import Types from './Types';
import { getNews, getNewsDetails } from 'services/api/API';
import Utils from 'utils/Utils';
import { Style } from 'resources/styles';

export const apiGetNews = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getNews(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetNews - Error: ', response);
        }
        dispatch({ type: Types.GET_LIST_NEWS_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetNews - Success: ', response);
        }
        dispatch({
          type: Types.GET_LIST_NEWS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const apiGetNewsDetails = props => async dispatch => {
  dispatch(setLoadingState(true));
  await dispatch(
    getNewsDetails(
      props,
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetNewsDetails - Error: ', response);
        }
        dispatch({ type: Types.GET_NEWS_DETAILS_FAILED });
      },
      (tag, response) => {
        if (__DEV__) {
          console.log('apiGetNewsDetails - Success: ', response);
        }
        dispatch({
          type: Types.GET_NEWS_DETAILS_SUCCESS,
          payload: response,
        });
      },
    ),
  );
  dispatch(setLoadingState(false));
};

export const clearDataNews = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_NEWS });
};

export const clearDataNewsDetail = () => async dispatch => {
  dispatch({ type: Types.CLEAR_DATA_NEWS_DETAIL });
};

export const getDateTimeNews = item => {
  const date = getNewsPublishedAt(item);
  const day = Utils.getDayFromParam(date, 'DD/MM/YYYY');
  const month = Utils.getMonthFromParam(date, 'DD/MM/YYYY');
  const year = Utils.getYearFromParam(date, 'DD/MM/YYYY');

  return `${day} ${month} ${year}`;
};

export const getNewsContentHtml = (
  data,
  customImgSize = { width: '', height: '' },
  hasCustomImgSize = true,
) => {
  if (data?.content) {
    const styleCustom =
      customImgSize?.width &&
      `style="width: ${customImgSize?.width};${
        customImgSize?.height ? ` height=${customImgSize.height}` : ''
      }"`;

    const styleImage = `style="width: ${
      Style.DEVICE_WIDTH - Style.PADDING_LESS9
    }px"`;

    const styleToInject = styleCustom || styleImage;

    let html = data.content;
    let searchImage = html.search('<img') + 5;

    if (html.search('<img') !== -1 && hasCustomImgSize) {
      html =
        html.substring(0, searchImage) +
        styleToInject +
        html.substring(searchImage, html.length);
    }

    return html;
  }
  return '';
};

export const getNewsContentHtmlAddingTitle = data => {
  const title = getNewsTitle(data);
  const content = data ? data.content : '';

  // Add title to the html content
  return title
    ? '<h1 style="font-size: 20px; color: #1c752c;">' +
        title +
        '</h1>' +
        content
    : content;
};

export const getSharingNews = data => {
  return data && data.news ? data.news : '';
};

export const getNewsTitle = data => {
  return data ? data.title : '';
};

export const getNewsImage = item => {
  return item ? item.image : '';
};

export const getNewsPostId = item => {
  return item ? item.post_id : '';
};

export const getNewsPublishedAt = item => {
  return item ? item.published_at : '';
};

export const getNewsUrl = data => {
  return data ? data.share_url : '';
};

export const setLoadingState = value => async dispatch => {
  dispatch({
    type: Types.SET_LOADING_NEWS,
    payload: value,
  });
};

export const setNewsDataState = ({ prop, value }) => ({
  type: Types.SET_DATA_NEWS,
  payload: { prop, value },
});

export const setUncheckDataFilter = () => ({
  type: Types.UNCHECK_DATA_NEWS_FILTER,
});

export const updateNewsList = () => async (dispatch, getState) => {
  const { dataNewsParent, dataNewsFilter } = getState().NewsReducer;

  const filterApplied = dataNewsFilter.find(item => {
    if (item.enable === true) {
      return item;
    }
  });

  const dataNews = [];

  if (filterApplied) {
    dataNewsParent.map(element => {
      if (element.categories.includes(filterApplied.label)) {
        dataNews.push(element);
      }
    });
    return dispatch(setNewsDataState({ prop: 'dataNews', value: dataNews }));
  }
  dispatch(setNewsDataState({ prop: 'dataNews', value: dataNewsParent }));
};
