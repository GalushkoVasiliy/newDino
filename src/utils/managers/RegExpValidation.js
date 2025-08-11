import { AppRegex } from '../AppRegex';

export const FormErrors = {
  ALPHA_NUMERIC: 'alpahNumeric',
  ONLY_NUMBERS: 'onlyNumbers',
  ONLY_LETTERS: 'onlyLetters',
  NOT_EMPTY: 'notEmpty',
  ONLY_TRUE: 'onlyTrue',
  FIT_DNI: 'fitsDni',
  FIT_NIE: 'fitNie',
  FIT_NIF: 'fitNif',
};
export const formRegex = {
  [FormErrors.ALPHA_NUMERIC]: AppRegex.onlyAlphaNumeric,
  [FormErrors.ONLY_NUMBERS]: AppRegex.onlyNumbers,
  [FormErrors.ONLY_LETTERS]: AppRegex.onlyLetters,
  [FormErrors.NOT_EMPTY]: AppRegex.notEmpty,
  [FormErrors.ONLY_TRUE]: AppRegex.onlyTrue,
  [FormErrors.FIT_DNI]: AppRegex.fitDni,
  [FormErrors.FIT_NIE]: AppRegex.fitNie,
  [FormErrors.FIT_NIF]: AppRegex.fitNif,
};

// export const errorMessageByError = {
//   [FormErrors.ALPHA_NUMERIC]: 'Solo se admiten letras y números, sin tildes',
//   [FormErrors.ONLY_NUMBERS]: 'Solo números permitidos',
//   [FormErrors.ONLY_LETTERS]: 'Solo letras permitidas, sin tildes',
//   [FormErrors.NOT_EMPTY]: 'Rellena el campo',
//   [FormErrors.ONLY_TRUE]: 'Debes marcar la casilla',
// };
