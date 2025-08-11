import { strings } from '../../../../../resources/locales/i18n';
import {
  FormErrors,
  formRegex,
} from '../../../../../utils/managers/RegExpValidation';

export const registerCodeForRaffleValidation = (props = {}) => {
  const { ALPHA_NUMERIC, NOT_EMPTY } = FormErrors;
  const { formCode } = props;
  const error = [];

  if (!formRegex[NOT_EMPTY].test(formCode?.trim())) {
    error.push({ key: 'formCode', value: strings('error.form.notEmpty') });

    return error;
  }
  if (!formRegex[ALPHA_NUMERIC].test(formCode?.trim())) {
    error.push({
      key: 'formCode',
      value: strings('error.form.onlyAlphaNumeric'),
    });

    return error;
  }

  return null;
};

export * from './alertsByResponseCode';
export * from './handlePostRegisterResponse';
