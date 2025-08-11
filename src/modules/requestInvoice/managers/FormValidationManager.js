import {
  isValidDni,
  isValidEmail,
  isValidName, isValidNumber,
  isValidPhone,
  isValidPostalCode,
  isValidString, ValidCIF, validCIF, validDNI, validNIE
} from 'utils/managers/FormValidation';
import {strings} from 'resources/locales/i18n';


export const formRequestInfo = (props) => {
  const { name, email, firstEmailValue, isNew, address, address2, postalCode, city, province, phone } = props;
  const error = [];

  if (isNew) {

    let {dni} = props;

    dni = dni.toUpperCase().replace(/\s/, '');

    let dniRegex = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/g;
    let nieRegex = /^[XYZ][0-9]{7}[TRWAGMYFPDXBNJZSQVHLCKE]$/g;
    let cifRegex = /^([ABCDEFGHJKLMNPQRSUVW])(\d{7})([0-9A-J])$/;
    let passportRegex = /^[A-Z]{3}[0-9]{6}$/g;

    let type = '';

    if ( dni.match( dniRegex ) ) {
      type = 'dni';
    } else if ( dni.match( nieRegex ) ) {
      type = 'nie';
    } else if ( dni.match( cifRegex ) ) {
      type = 'cif';
    } else if ( dni.match( passportRegex ) ) {
      type = 'passport';
    } else {
      type = 'error';
      error.push({key: 'dni', value: strings('error.form.invalidFormat')});
    }

    switch (type) {
      case 'dni':
        validDNI(dni) ? null : error.push({key: 'dni', value: strings('error.form.invalidFormat')});
        break;
      case 'nie':
        validNIE(dni) ? null : error.push({key: 'dni', value: strings('error.form.invalidFormat')});
        break;
      case 'cif':
        ValidCIF(dni) ? null : error.push({key: 'dni', value: strings('error.form.invalidFormat')});
        break;
      case 'passport':
        passportRegex.test(dni) ? null :  error.push({key: 'dni', value: strings('error.form.invalidFormat')}) ;
        break;
    }


    // Name
    if (!isValidName(name.trim())) {
      error.push({ key: 'name', value: strings('error.form.invalidName') });
    }

    // Address
    if (!isValidName(address.trim())) {
      error.push({ key: 'address', value: strings('error.form.invalidAddress') });
    }

    // Address 2
    //if (!isValidNumber(address2.trim())) {
    //error.push( { key: 'address2', value: strings('error.form.invalidAddress') });
    //}

    // PostalCode
    if (!isValidPostalCode(postalCode.trim())) {
      error.push({ key: 'postalCode', value: strings('error.form.invalidPostalCode') });
    }

    // City
    if (!isValidString(city.trim())) {
      error.push({ key: 'city', value: strings('error.form.invalidCity') });
    }

    // Phone
    if (!isValidPhone(phone.trim())) {
      error.push({ key: 'phone', value: strings('register.error.invalidPhone') });
    }
  }

  // Email
  if (!isValidEmail(email.trim())) {
    console.log({email})
    error.push({ key: 'email', value: strings('error.form.invalidEmailFormat') });
  }

  if (error.length !== 0){
    return error
  }

  // Validation OK
  return null;
};

export const formRequestInfoDni = (props) => {
  let {dni} = props;

  dni = dni.toUpperCase().replace(/\s/, '');

  let dniRegex = /^[0-9]{8}[TRWAGMYFPDXBNJZSQVHLCKE]$/g;
  let nieRegex = /^[XYZ][0-9]{7}[TRWAGMYFPDXBNJZSQVHLCKE]$/g;
  let cifRegex = /^([ABCDEFGHJKLMNPQRSUVW])(\d{7})([0-9A-J])$/;
  let passportRegex = /^[A-Z]{3}[0-9]{6}$/g;

  let type = '';

  if ( dni.match( dniRegex ) ) {
    type = 'dni';
  } else if ( dni.match( nieRegex ) ) {
    type = 'nie';
  } else if ( dni.match( cifRegex ) ) {
    type = 'cif';
  } else if ( dni.match( passportRegex ) ) {
    type = 'passport';
  } else {
    type = 'error';
    return [{key: 'dni', value: strings('error.form.invalidFormat')}];
  }

  switch (type) {
    case 'dni':
      return validDNI(dni) ? null : [{key: 'dni', value: strings('error.form.invalidFormat')}];
    case 'nie':
      return validNIE(dni) ? null : [{key: 'dni', value: strings('error.form.invalidFormat')}];
    case 'cif':
      return ValidCIF(dni) ? null : [{key: 'dni', value: strings('error.form.invalidFormat')}];
      case 'passport':
      return passportRegex.test(dni) ? null : [{key: 'dni', value: strings('error.form.invalidFormat')}] ;
  }
}


