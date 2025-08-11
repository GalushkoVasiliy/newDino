import {strings} from '../../resources/locales/i18n';

export default class ContactManager {
  static getInfoLink = (data) => {
    return data && data.info_link
      ? data.info_link : '';
  };

  static getInfoText1 = (data) => {
    return data && data.info_text1
      ? data.info_text1 : '';
  };

  static getInfoText2 = (data) => {
    return data && data.info_text2
      ? data.info_text2 : '';
  };

  static getLegalLink = (data) => {
    return data && data.legal_link
      ? data.legal_link : '';
  };

  static getLegalText = (data) => {
    return data && data.legal_text
      ? data.legal_text : '';
  };

  static getReasonOptions = (data) => {

    const newArray = [{value: '', label: strings('placeholder.selectAnOption')}];
    if (data && data.reason_options){
      data.reason_options.map((item) => {
        newArray.push({
          label: item.label,
          value: item.value
        })
      });
    }

    return newArray;
  };

  static getSchedule = (data) => {
    return data && data.schedule
      ? data.schedule : '';
  };

  static getTelephone = (data) => {
    return data && data.telephone
      ? data.telephone : '';
  };

  static getIncidenceOptions = (data) => {

    const newArray = [{value: '', label: strings('placeholder.selectAnOption')}];
    if (data && data.incidence_options){
      data.incidence_options.map((item) => {
        newArray.push({
          label: item.label,
          value: item.value
        })
      });
    }


    return newArray;
  };

}


