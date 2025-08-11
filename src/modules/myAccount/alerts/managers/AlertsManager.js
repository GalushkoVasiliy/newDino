import moment from 'moment';
import {strings} from '../../../../resources/locales/i18n';


export default class AlertsManager {
  static getId = (data) => {
    return data && data.id ?
      data.id : '';
  };

  static getCreatedAt = (data) => {
    return data && data.created_at ?
      data.created_at : '';
  };

  static getExtraMessage = (data) => {
    return data && data.extra_message ?
      data.extra_message : '';
  };

  static getDateTime = (data) => {
    const createdAt = AlertsManager.getCreatedAt(data);
    let text = ''

    let lastDateUser = moment(createdAt, "YYYY-MM-DD");
    let diff = moment().diff(lastDateUser, 'days');

    if (diff === 0){
      text = strings('days.today');
    } else if (diff === 1) {
      text = strings('days.yesterday');
    } else {
      text = strings('alerts.daysAgo', { day: diff });
    }

    return text

  };

  static getDescription = (data) => {
    return data && data.description ?
      data.description : '';
  };

  static getTitle = (data) => {
    return data && data.title ?
      data.title : '';
  };

  static getType= (data) => {
    return data && data.type ?
      data.type : '';
  };

  static getPushData= (data) => {
    return data && data.push_data ?
      data.push_data : '';
  };

  static getIsReaded= (data) => {
    return data && data.is_readed ?
      data.is_readed : '';
  };


}
