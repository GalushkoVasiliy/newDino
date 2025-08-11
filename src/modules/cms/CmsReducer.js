import Types from './Types';

const INITIAL_STATE = {
  isLoadingCms: false,
  isLoadingCmsBlock: false,
  dataCms: '',
  dataCmsBlock: '',
  cmsBlockSelect: '',
  cmsSelect: '',
  showBlockCms: false,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    /** CLEAR DATA **/
    case Types.CLEAR_DATA_CMS:
      return { ...INITIAL_STATE };

    /** CMS **/
    case Types.GET_CMS_SUCCESS:
      return { ...state, dataCms: action.payload };

    case Types.GET_CMS_BLOCK_SUCCESS:
      return { ...state, dataCmsBlock: action.payload };

    /** UPDATE STATE **/
    case Types.SET_CMS_STATE:
      return { ...state, [action.payload.prop]: action.payload.value };

    default:
      return state;
  }
};
