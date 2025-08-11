import { strings } from '../../../../resources/locales/i18n';
import validationPhone from 'phone';
import {
  isValidEmail,
  isValidNameLogin,
  isValidSurnameLogin,
} from '../../../../utils/managers/FormValidation';

export const formCustomerInfoManager = props => {
  const { phone, name, surname, email, phoneCode } = props;

  const error = [];

  if (!isValidNameLogin(name.trim())) {
    error.push({ key: 'name', value: strings('register.error.invalidName') });
  }

  if (!isValidSurnameLogin(surname.trim())) {
    error.push({
      key: 'surname',
      value: strings('register.error.invalidSurname'),
    });
  }

  if (!isValidEmail(email.trim())) {
    error.push({
      key: 'email',
      value: strings('login.error.invalidEmailFormat'),
    });
  }

  const { isValid } = validationPhone(phone, { country: phoneCode });

  if (!isValid) {
    error.push({ key: 'phone', value: strings('error.form.invalidPhone') });
  }

  if (error.length !== 0) {
    return error;
  }

  // Validation OK
  return null;
};
