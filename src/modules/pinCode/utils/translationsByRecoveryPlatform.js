import { strings } from '../../../resources/locales/i18n';
import { RecoveryPlatformType } from '../../../utils/managers';

export const translationsByRecoveryPlatform = {
  [RecoveryPlatformType.SMS]: {
    title: strings('pinCode.verifyYourIdentity'),
    paragraph: strings('pinCode.sentCodePhone'),
    inputLabel: strings('pinCode.smsCode'),
    recieveCode: strings('pinCode.receivedYourSmsCode'),
  },
  [RecoveryPlatformType.EMAIL]: {
    title: strings('rememberPassword.title'),
    paragraph: strings('rememberPassword.message'),
    inputLabel: strings('label.enterCode'),
    recieveCode: strings('rememberPassword.receiveCode'),
  },
};
