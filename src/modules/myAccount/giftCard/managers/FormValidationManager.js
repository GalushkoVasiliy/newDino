import {strings} from 'resources/locales/i18n';
import {isValidEquallyCardNumber} from 'utils/managers/FormValidation';


export const formGiftCard = (props) => {
  const { cardNumber } = props;
  const error = [];

  // Card Number
  if (!isValidEquallyCardNumber(cardNumber, 13)) {
    error.push( { key: 'cardNumber', value: strings('error.form.invalidGiftCard') });
  }

  if (error.length !== 0){
    return error
  }

  // Validation OK
  return null;
};