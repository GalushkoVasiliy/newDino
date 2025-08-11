import { strings } from '../../../../../../resources/locales/i18n';
import {
  isValidDocument,
  isValidPhone,
} from '../../../../../../utils/managers/FormValidation';
import {
  formRegex,
  FormErrors,
} from '../../../../../../utils/managers/RegExpValidation';

export const RGPDFormManager = (props = {}) => {
  const { dni, phone, island, acceptedRpgd } = props;
  let error = [];

  Object.entries(props).map(([key, value]) => {
    if (
      key !== 'accepetedRgpd' &&
      key !== 'island' &&
      !formRegex[FormErrors.NOT_EMPTY].test(value)
    ) {
      error.push({ key, value: strings('error.form.notEmpty') });
    }
  });

  if (dni && !isValidDocument(dni)) {
    error.push({ key: 'dni', value: strings('error.form.invalidDni') });
  }

  if (phone && !isValidPhone(phone)) {
    error.push({ key: 'phone', value: strings('error.form.invalidPhone') });
  }

  if (!island?.value) {
    error.push({ key: 'island', value: strings('error.form.notEmpty') });
  }
  if (!acceptedRpgd) {
    error.push({ key: 'acceptedRpgd', value: strings('error.form.notEmpty') });
  }

  if (!error.length) {
    return null;
  }

  return error;
};
