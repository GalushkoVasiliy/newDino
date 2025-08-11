import { FormErrors, formRegex } from './RegExpValidation';

export const emailValidator = email => {
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return regex.test(email);
};

export const isChecked = checkBoxValue =>
  typeof checkBoxValue === 'boolean' && checkBoxValue;

export const isValidCardAmount = amount => {
  // Check format
  if (!amount || typeof amount !== 'string') {
    return false;
  }

  // Check length
  return amount;
};

export const isValidCardCVV = cvv => {
  // Check format
  if (!cvv || typeof cvv !== 'string') {
    return false;
  }

  // Check length
  return cvv.length >= 3;
};

export const isValidCardExpirationDate = expirationDate => {
  // Check format
  if (!expirationDate || typeof expirationDate !== 'string') {
    return false;
  }

  // Check length
  return expirationDate.length >= 5;
};

export const isValidEquallyCardNumber = (card, cardLength) => {
  // Check format
  if (!card || typeof card !== 'string') {
    return false;
  }

  // Remove blank spaces
  card = card.replace(/ /g, '');

  // Check length
  return card.length === cardLength;
};

export const isValidCardNumber = (card, cardLength) => {
  // Check format
  if (!card || typeof card !== 'string') {
    return false;
  }

  // Remove blank spaces
  card = card.replace(/ /g, '');

  // Check length
  return card.length >= cardLength;
};

export const isValidDni = dni => {
  // Check format
  if (!dni || typeof dni !== 'string') {
    return false;
  }

  let number;
  let leter;
  let word;
  let regular_dni_expression = /^\d{8}[a-zA-Z]$/;

  if (regular_dni_expression.test(dni)) {
    number = dni.substr(0, dni.length - 1);
    leter = dni.substr(dni.length - 1, 1);
    number = number % 23;
    word = 'TRWAGMYFPDXBNJZSQVHLCKET';
    word = word.substring(number, number + 1);
    if (word != leter.toUpperCase()) {
      //console.log('Dni erroneo, la word del NIF no se corresponde');
      return false;
    } else {
      //console.log('Dni correcto');
      return true;
    }
  } else {
    //console.log('Dni erroneo, formato no válido');
    return false;
  }
};

export const isValidEmail = email => {
  const regex =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  // Check format
  if (!email || typeof email !== 'string') {
    return false;
  }

  return regex.test(email);
};

export const isValidLoginForm = (username, password) => {
  return isValidEmail(username) && isValidPassword(password);
};

export const isValidName = name => {
  // Check format
  if (!name || typeof name !== 'string') {
    return false;
  }

  // Check length
  return name.length > 0;
};

export const isValidNameLogin = value => {
  const regex =
    /^(?=.*[a-zA-Z].*[a-zA-Z])[a-zA-Z0-9´'.áéíóúÁÉÍÓÚ\u00f1\u00d1 ]*$/;

  return regex.test(value);
};

export const isValidSurnameLogin = value => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚ´\u00f1\u00d1 -]+$/;

  return regex.test(value);
};

export const isValidPopulation = value => {
  const regex = /^[a-zA-ZáéíóúÁÉÍÓÚ'´äëïöüÄËÏÖÜ\u00f1\u00d1 ]{1,}$/;

  return regex.test(value) && value.length <= 40;
};

export const isValidStreet = value => {
  const regex =
    /^(?=.*[a-zA-ZáéíóúÁÉÍÓÚ\u00f1\u00d1].*[a-zA-ZáéíóúÁÉÍÓÚ\u00f1\u00d1])[a-zA-Z\u00f1\u00d1áéíóúÁÉÍÓÚ0-9\.\,\-\º\ª ]+$/;

  return regex.test(value) && value.length <= 50;
};

export const isValidNumber = value => {
  // Check format
  const regex = /^-?\d+$/;

  // Check length
  return regex.test(value);
};

export const isFloor = value => {
  const regex = /^[0-9]+$/;

  if (value === '') {
    return true;
  }

  return regex.test(value);
};

export const isDoor = value => {
  const regex = /^[A-Za-z0-9ÁÉÍÓÚáéíóúÑñ]+$/;

  if (value === '') {
    return true;
  }

  return regex.test(value);
};

export const isValidCardPassword = password => {
  // Check format
  const regex = /[0-9]{4}/g;
  const passwordInt = parseInt(password);
  if (!passwordInt || typeof passwordInt !== 'number') {
    return false;
  }
  // Check length
  return regex.test(password.trim());
};

export const isValidPassword = password => {
  // Check format
  if (!password || typeof password !== 'string') {
    return false;
  }

  // Check length
  return password.length >= 6;
};

export const isValidPasswordCoincidence = (password, passwordRepeat) => {
  // Check format
  if (
    !password ||
    !passwordRepeat ||
    typeof password !== 'string' ||
    typeof passwordRepeat !== 'string'
  ) {
    return false;
  }

  // Check length
  if (password.length !== passwordRepeat.length) {
    return false;
  }

  // Check passwords
  return password.trim() === passwordRepeat.trim();
};

export const isValidPhone = phone => {
  // Check format

  return /^[\+]?[0-9]{3}[0-9]{3}[0-9]{3,6}$/g.test(phone);
};

export const isValidPostalCode = postalCode => {
  // Check format
  if (!postalCode || typeof postalCode !== 'string') {
    return false;
  }

  if (postalCode.length < 5) {
    return false;
  }

  return !/[^0-9]/g.test(postalCode);
};

export const isValidString = value => {
  // Check format
  if (!value || typeof value !== 'string') {
    return false;
  }

  // Check length
  return value.length > 0;
};

export const isValidObject = value => {
  // Check format
  if (!value || typeof value !== 'object') {
    return false;
  }

  // Check length
  return true;
};

export const validDNI = dni => {
  var dni_letters = 'TRWAGMYFPDXBNJZSQVHLCKE';
  var letter = dni_letters.charAt(parseInt(dni, 10) % 23);

  return letter == dni.charAt(8);
};

export const validNIE = nie => {
  var nie_prefix = nie.charAt(0);

  switch (nie_prefix) {
    case 'X':
      nie_prefix = 0;
      break;
    case 'Y':
      nie_prefix = 1;
      break;
    case 'Z':
      nie_prefix = 2;
      break;
  }

  return validDNI(nie_prefix + nie.substr(1));
};

export const ValidCIF = cif => {
  if (!cif || cif.length !== 9) {
    return false;
  }

  var letters = ['J', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
  var digits = cif.substr(1, cif.length - 2);
  var letter = cif.substr(0, 1);
  var control = cif.substr(cif.length - 1);
  var sum = 0;
  var i;
  var digit;

  if (!letter.match(/[A-Z]/)) {
    return false;
  }

  for (i = 0; i < digits.length; ++i) {
    digit = parseInt(digits[i]);

    if (isNaN(digit)) {
      return false;
    }

    if (i % 2 === 0) {
      digit *= 2;
      if (digit > 9) {
        digit = parseInt(digit / 10) + (digit % 10);
      }

      sum += digit;
    } else {
      sum += digit;
    }
  }

  sum %= 10;
  if (sum !== 0) {
    digit = 10 - sum;
  } else {
    digit = sum;
  }

  if (letter.match(/[ABEH]/)) {
    return String(digit) === control;
  }
  if (letter.match(/[NPQRSW]/)) {
    return letters[digit] === control;
  }

  return String(digit) === control || letters[digit] === control;
};

export const isValidDocument = document => {
  let isValid = false;

  if (
    formRegex[FormErrors.FIT_DNI].test(document) ||
    formRegex[FormErrors.FIT_NIE].test(document) ||
    formRegex[FormErrors.FIT_NIF].test(document)
  ) {
    isValid = true;
  }

  return isValid;
};
