export default class PopupLoginManager {

  static getCmsBlock = (data) => {
    return data && data.cms_block
      ? data.cms_block : '';
  };


  static getEnabled = (data) => {
    return data && data.enabled
      ? data.enabled : false;
  };


  static getExpiration = (data) => {
    return data && data.expiration
      ? data.expiration : 0;
  };


  static getVersion = (data) => {
    return data && data.version
      ? data.version : '';
  };
}
