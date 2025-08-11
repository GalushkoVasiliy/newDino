import Color from "../../resources/values/Color";


export default class ManagerModalAlerts {

  static getButtonText = (data) => {
    return  data?.button_text || '';
  };

  static getId = (data) => {
    return  data?.id || '';
  };

  static getCanBlock = (data) => {
    return  data?.can_block || false;
  }

  static getCanClose = (data) => {
    return  data?.can_close || false;
  };

  static getImage = (data) => {
    return  data?.image || '';
  };
  static getMessage = (data) => {
    return  data?.message || '';
  };

  static getPriority = (data) => {
    return  data?.priority || '';
  };

  static getSeverityColor = (data) => {
    const severity =  ManagerModalAlerts.getSeverity(data)


    let color = Color.second

    if (severity === severityType.SEVERITY_MEDIUM){
      color = 'orange'
    } else if (severity === severityType.SEVERITY_HIGH){
      color = 'indianred'
    }

    return color
  };

  static getName = (data) => {
    return  data?.name || '';
  };

  static getModalType = (data) => {
    return  data?.modal_type || '';
  };

  static getSeverity = (data) => {
    return  data?.severity || '';
  };

  static getBlockText = (data) => {
    return  data?.can_block_text || '';
  };


  static getModalByType = (data, modalType) => {
    let result = null

    if (data && data.length !== 0) {
      data.find((item) => {
        if (ManagerModalAlerts.getModalType(item) === modalType) {
          return result = item
        }
      })
    }

    return result
  };


}

export const modalType = Object.freeze({
  MODAL: "modal",
  HEADER_FIXED: "header_fixed",
});

export const severityType = Object.freeze({
  SEVERITY_LOW: 0,
  SEVERITY_MEDIUM: 4,
  SEVERITY_HIGH: 7,
});
