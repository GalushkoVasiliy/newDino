import { Dimensions, Platform } from 'react-native';
import Config from 'react-native-config';
import moment from 'moment/min/moment-with-locales';

// Resources
import { getLocale } from '../resources/locales/i18n';

export default class Utils {
  static formatDateTime = (datetime, format) => {
    try {
      const locale = getLocale();

      if (locale) {
        moment.locale(locale.substring(0, 2));
      }
      return moment(datetime).parseZone().format(format);
    } catch (error) {
      return moment(datetime).format(format);
    }
  };

  static formatPrice = value => {
    return `${value} ${Config.CURRENCY}`;
  };

  /**
   * birthDate is a string with format DD/MM/YYYY
   * @param birthDate
   * @returns {number}
   */
  static getBirthDateFromDate = birthDate => {
    // Convert string (DD/MM/YYYY) to date
    const date = moment(birthDate, 'DD/MM/YYYY').toDate();
    const ageDifMs = Date.now() - date.getTime();
    const ageDate = new Date(ageDifMs); // milliseconds from epoch
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  static getCurrentDatetime = () => {
    return new Date(Date.now());
  };

  static getCurrentDateFromParam = param => {
    if (!param) {
      return '';
    }

    return moment().format(param);
  };

  static getCurrentDateTimeFormatted = format => {
    const currentDate = Utils.getCurrentDatetime();
    return format
      ? moment(currentDate).format(format)
      : moment(currentDate).format();
  };

  static getDateFormattedFromParam = (date, param) => {
    if (!date || !param) {
      return '';
    }

    try {
      const locale = getLocale();

      if (locale) {
        moment.locale(locale.substring(0, 2));
      }
      return moment(date).parseZone().format(param);
    } catch (error) {
      return '';
    }
  };

  static getDayFromParam = (date, dateFormat) => {
    try {
      const locale = getLocale();
      if (locale) {
        moment.locale(locale.substring(0, 2));
      }
      return moment(date, dateFormat).parseZone().format('DD');
    } catch (error) {
      console.log('Error formatting Day');
      return moment(date, dateFormat).date();
    }
  };

  static getMonthFromParam = (date, dateFormat) => {
    try {
      const locale = getLocale();
      if (locale) {
        moment.locale(locale.substring(0, 2));
      }
      return moment(date, dateFormat).parseZone().format('MMMM');
    } catch (error) {
      console.log('Error formatting Month');
      return moment(date, dateFormat).month();
    }
  };

  static getParamsFromUrl = url => {
    console.log('Url: ', url);
    let regex = /[?&]([^=#]+)=([^&#]*)/g,
      params = {},
      match;

    while ((match = regex.exec(url))) {
      params[match[1]] = match[2];
    }

    console.log('Params: ', params);
    return params;
  };

  static getYearFromParam = (date, dateFormat) => {
    try {
      const locale = getLocale();
      if (locale) {
        moment.locale(locale.substring(0, 2));
      }
      return moment(date, dateFormat).parseZone().format('YYYY');
    } catch (error) {
      console.log('Error formatting Year');
      return moment(date, dateFormat).year();
    }
  };

  static isIphoneX = (height, width) => {
    return (
      // This has to be iOS duh
      Platform.OS === 'ios' &&
      // Accounting for the height in either orientation
      (height === 812 || width === 812)
    );
  };

  static stringCapitalized = string => {
    return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase();
  };

  // Only for units, not converting decimal numbers
  static parseIntBase10 = (stringToConvert = '10') =>
    parseInt(stringToConvert, 10);
}
