export default class DeleteAccountManager {
  static getEnabled = data => {
    return data && data.enabled ? data.enabled : false;
  };

  static getMessage = data => {
    return data && data.message ? data.message : '';
  };

  static getLogout = data => {
    return data && data.logout ? data.logout : false;
  };

  static getConfirmText = data => {
    return data && data.confirm_text ? data.confirm_text : '';
  };

  static getSecurityMenuEnable = data => {
    return data && data.security_menu_enable
      ? data.security_menu_enable
      : false;
  };

  static getShowConfirm = data => {
    return data && data.show_confirm ? data.show_confirm : '';
  };
}
