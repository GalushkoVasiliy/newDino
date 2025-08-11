import Types from './Types';
import moment from 'moment';
import PopupLoginManager from './PopupLoginManager';
import Utils from '../../utils/Utils';
import Routing from '../../Routing';
import {setCmsState} from '../cms/CmsActions';

export const addPopupLogin = (username) => async(dispatch, getState) => {

  const { popupConfig } = getState().AppReducer;
  let { dataPopupLogin } = getState().PopupLoginReducer;

  dataPopupLogin = dataPopupLogin ? dataPopupLogin : []

  const itemPopup = {
    username: username,
    timeLogin: moment().unix(),
    version: PopupLoginManager.getVersion(popupConfig)
  }

  let findUser = false;
  let indexUser = -1;


  dataPopupLogin.map((item, index) => {
    if (item.username === username){
      findUser = true;
      indexUser = index;
    }
  })

  if (findUser){
    const dataPopupUser = dataPopupLogin[indexUser];

    let timeExpiration = moment(dataPopupUser.timeLogin, 'X').add(PopupLoginManager.getExpiration(popupConfig), 'second')

    // CHECK VERSION AND TIME
    if (PopupLoginManager.getVersion(popupConfig) > PopupLoginManager.getVersion(dataPopupUser) || moment().unix() > timeExpiration.unix()) {
      dispatch(setCmsState({prop:'cmsBlockSelect', value: PopupLoginManager.getCmsBlock(popupConfig) }))
      dispatch(setCmsState({prop:'showBlockCms', value: true }))
    }

    dataPopupLogin[indexUser] = itemPopup;
  } else {
    dispatch(setCmsState({prop:'cmsBlockSelect', value: PopupLoginManager.getCmsBlock(popupConfig) }))
    dispatch(setCmsState({prop:'showBlockCms', value: true }))
    dataPopupLogin.push(itemPopup);
  }

  dispatch(setPopupLoginState({
    prop: 'dataPopupLogin',
    value: dataPopupLogin.slice()
  }));

};

export const setPopupLoginState = ({ prop, value }) => ({
  type: Types.SET_POPUP_LOGIN_STATE,
  payload: { prop, value }
});
