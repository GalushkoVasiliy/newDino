import { Linking, Platform } from 'react-native';
import DialogManager from '../../../../utils/managers/DialogManager';
import { strings } from '../../../../resources/locales/i18n';
import { AppRegex } from '../../../../utils/AppRegex';

export const AnswerType = {
  PASSWORD: 'password',
  PHONE: 'phone',
  DEFAULT: 'default',
};
export const answerTypeValidation = (answer = '') => {
  if (!answer || typeof answer !== 'string') {
    return false;
  }
  switch (answer) {
    case AppRegex.onlyNumbers.test(answer):
      return AnswerType.PHONE;
    case answer.includes('ñ'):
      return AnswerType.PASSWORD;
    default:
      return AnswerType.DEFAULT;
  }
};

export const openPhoneCallLog = phoneNumber => {
  if (!phoneNumber) {
    return;
  }
  const isAndroid = Platform.OS === 'android';
  const phoneInput = `${isAndroid ? 'telprompt' : 'tel'}:${phoneNumber}`;
  Linking.canOpenURL(phoneInput).then(supported => {
    if (!supported) {
      DialogManager.singleAlert(strings('error.noCallLogAvailable.message'));
      return;
    }
    return Linking.openURL(phoneInput);
  });
};
