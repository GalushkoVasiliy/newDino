import { strings } from '../../../../resources/locales/i18n';
import {
  PasswordRecoveryMethodType,
  isValidPassword,
  isValidPasswordCoincidence,
} from '../../../../utils/managers';

export const formCustomerPasswordManager = props => {
  const { password, passwordNew, passwordNewRepeat, recoveryMethod } = props;

  const error = [];

  if (recoveryMethod === PasswordRecoveryMethodType.CURRENT_PASSWORD) {
    if (!password) {
      error.push({ key: 'password', value: strings('error.form.notEmpty') });
    }
  }

  if (!isValidPassword(passwordNew)) {
    error.push({
      key: 'passwordNew',
      value: strings('login.error.invalidPasswordLength'),
    });
  }

  if (
    passwordNew &&
    isValidPassword(passwordNew) &&
    !isValidPasswordCoincidence(passwordNew, passwordNewRepeat)
  ) {
    error.push({
      key: 'passwordNewRepeat',
      value: strings('register.error.invalidPasswordCoincidence'),
    });
  }

  if (error.length !== 0) {
    return error;
  }

  return null;
};
