import {strings} from 'resources/locales/i18n';


export const formRatingPurchase = (props) => {
  const { checkBoxRate } = props;
  const error = [];
  let count = 0;

  // Rate
  // if (!checkBoxRate[position]) {
  //   error.push( { key: 'checkBoxRate', value: strings('error.form.noOptionSelected') });
  // }

  checkBoxRate.map((item) => {
    if (item === '' || item === null || item === 'undefined') {
      count = count + 1;
    }
  });

  if (count > 0) {
    error.push( { key: 'checkBoxRate', value: strings('error.form.noOptionSelected') });
  }

  if (error.length !== 0){
    return error;
  }

  // Validation OK
  return null;
};