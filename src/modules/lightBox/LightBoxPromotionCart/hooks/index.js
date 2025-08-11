import Routing from '../../../../Routing';

export const usePromotionActions = props => {
  function _apiGetPromotion() {
    const { accessToken, storeCode } = props;
    const propsForRequest = { accessToken, storeCode };
    props?.apiGetPromotion(propsForRequest);
  }

  function _clearPromotion() {
    props?.clearPromotion();
  }
  function _close() {
    Routing.pop();
  }

  return { _apiGetPromotion, _clearPromotion, _close };
};
