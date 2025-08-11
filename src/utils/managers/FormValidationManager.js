// Resources
import { strings } from '../../resources/locales/i18n';
import validationPhone from 'phone';

// Utils
import {
  isChecked,
  isValidCardAmount,
  isValidCardCVV,
  isValidCardExpirationDate,
  isValidCardPassword,
  isValidDni,
  isValidCardNumber,
  isValidEmail,
  isValidName,
  isValidObject,
  isValidPassword,
  isValidPasswordCoincidence,
  isValidPhone,
  isValidPostalCode,
  isValidString,
  isValidNameLogin,
  isValidSurnameLogin,
  isValidStreet,
  isValidPopulation,
  isFloor,
  isDoor,
  isValidNumber,
} from '../../utils/managers/FormValidation';
import { Shipping } from '../../modules/checkout/CheckoutType';
import { getFindElement } from '../../modules/scheduleReservation/ManagerScheduleReservation';
import { getRequiredQuestion } from '../../modules/rating/managers/RatingManager';

export default class FormValidationManager {
  static formAddWalletCard(props) {
    const { cardNumber, password, pinRequired } = props;
    const error = [];

    if (!isValidCardNumber(cardNumber, 13)) {
      error.push({
        key: 'cardNumber',
        value: strings('error.form.invalidCard'),
      });
    }

    if (pinRequired) {
      if (!isValidCardPassword(password)) {
        error.push({
          key: 'password',
          value: strings('error.form.invalidPin'),
        });
      }
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  }

  static formAddress = props => {
    const {
      name,
      surname,
      address,
      city,
      postalCode,
      provinceValue,
      phone,
      number,
      floor,
      door,
    } = props;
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

    if (!isValidStreet(address.trim())) {
      error.push({
        key: 'address',
        value: strings('register.error.invalidAddress'),
      });
    }

    if (!isValidPopulation(city.trim())) {
      error.push({ key: 'city', value: strings('register.error.invalidCity') });
    }

    if (!isValidNumber(number.trim())) {
      error.push({
        key: 'number',
        value: strings('register.error.invalidNumber'),
      });
    }

    if (!isValidPostalCode(postalCode.trim())) {
      error.push({
        key: 'postalCode',
        value: strings('register.error.invalidPostalCode'),
      });
    }

    if (!isFloor(floor.trim())) {
      error.push({
        key: 'floor',
        value: strings('error.form.invalidCodeFloor'),
      });
    }

    if (!isDoor(door.trim())) {
      error.push({ key: 'door', value: strings('error.form.invalidCodeDoor') });
    }

    if (!provinceValue || provinceValue === '') {
      error.push({
        key: 'provinceValue',
        value: strings('register.error.noProvinceSelected'),
      });
    }

    if (!isValidPhone(phone.trim())) {
      error.push({
        key: 'phone',
        value: strings('register.error.invalidPhone'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formAddCoupon = props => {
    const { couponNumber } = props;
    const error = [];

    if (!couponNumber || couponNumber === '') {
      error.push({
        key: 'couponNumber',
        value: strings('anniversary.error.ErrorAnniversaryRascaCode'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formAnniversaryRasca = props => {
    const { anniversaryRascaCode } = props;
    const error = [];

    if (!anniversaryRascaCode || anniversaryRascaCode === '') {
      error.push({
        key: 'anniversaryRascaCode',
        value: strings('anniversary.error.ErrorAnniversaryRascaCode'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formAnniversaryTerns = props => {
    const { dni, phone, idIslandSelect, acceptAnniversary2020 } = props;
    const error = [];

    if (!isValidDni(dni.trim())) {
      error.push({ key: 'dni', value: strings('register.error.invalidDni') });
    }

    if (!isValidPhone(phone.trim())) {
      error.push({
        key: 'phone',
        value: strings('register.error.invalidPhone'),
      });
    }

    if (!idIslandSelect || idIslandSelect === '') {
      error.push({
        key: 'idIslandSelect',
        value: strings('shop.error.noIslandSelected'),
      });
    }

    if (!acceptAnniversary2020) {
      error.push({
        key: 'acceptAnniversary2020',
        value: strings('anniversary.error.acceptAnniversaryConditions'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formBlackFriday = props => {
    const { idCitySelect, idIslandSelect } = props;
    const error = [];

    if (!isValidString(idIslandSelect.trim())) {
      error.push({
        key: 'idIslandSelect',
        value: strings('shop.error.noIslandSelected'),
      });
    }

    if (!idCitySelect || idCitySelect === '') {
      error.push({
        key: 'idCitySelect',
        value: strings('shop.error.noLocation'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    return '';
  };

  static formCheckoutStepOne = props => {
    const {
      address,
      addressSelected,
      city,
      delivery,
      scheduleHours,
      phone,
      postalCode,
      province,
      pickup,
      pickupPoints,
      scheduleDays,
      shippingMethod,
      shop,
      pickupPointsSelect,
      dataTaquillaSelect,
      name,
      surname,
      number,
      floor,
      door,
      taquillas,
    } = props;

    const error = [];

    // pickup
    if (shippingMethod === Shipping.PICKUP) {
      if (!shop) {
        return strings('checkout.error.selectTaquilla');
      }

      if (!isValidObject(scheduleDays)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      if (!isValidObject(scheduleHours)) {
        return strings('scheduleReservation.error.noSelectHours');
      }

      if (!getFindElement(pickup.timeslots, scheduleHours)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      if (!isValidPhone(phone.trim())) {
        return [
          { key: 'phone', value: strings('register.error.invalidPhone') },
        ];
      }

      // Validation OK
      return '';
    }

    // pickup points
    if (shippingMethod === Shipping.PICKUPPOINTS) {
      if (!pickupPointsSelect) {
        return strings('checkout.error.selectShop');
      }

      if (!isValidObject(scheduleDays)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      if (!isValidObject(scheduleHours)) {
        return strings('scheduleReservation.error.noSelectHours');
      }

      if (!getFindElement(pickupPoints.timeslots, scheduleHours)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      if (!isValidPhone(phone.trim())) {
        return [
          { key: 'phone', value: strings('register.error.invalidPhone') },
        ];
      }

      // Validation OK
      return '';
    }

    // pickup points
    if (shippingMethod === Shipping.TAQUILLAS) {
      if (!isValidPhone(phone.trim())) {
        return strings('register.error.invalidPhone');
      }

      if (!dataTaquillaSelect) {
        return strings('checkout.error.selectTaquilla');
      }

      if (!isValidObject(scheduleDays)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      if (!isValidObject(scheduleHours)) {
        return strings('scheduleReservation.error.noSelectHours');
      }

      if (!getFindElement(taquillas.timeslots, scheduleHours)) {
        return strings('scheduleReservation.error.noSelectDay');
      }

      // Validation OK
      return '';
    }

    // delivery => Check address selected
    if (!addressSelected) {
      return strings('checkout.error.selectAddress');
    }

    // delivery => Check New Address form
    if (addressSelected === '0') {
      if (!isValidNameLogin(name.trim())) {
        error.push({
          key: 'name',
          value: strings('register.error.invalidName'),
        });
      }

      if (!isValidSurnameLogin(surname.trim())) {
        error.push({
          key: 'surname',
          value: strings('register.error.invalidSurname'),
        });
      }

      if (!isValidPhone(phone.trim())) {
        error.push({
          key: 'phone',
          value: strings('register.error.invalidPhone'),
        });
      }

      if (!isValidStreet(address.trim())) {
        error.push({
          key: 'address',
          value: strings('register.error.invalidAddress'),
        });
      }

      if (!isFloor(floor.trim())) {
        error.push({
          key: 'floor',
          value: strings('error.form.invalidCodeFloor'),
        });
      }

      if (!isDoor(door.trim())) {
        error.push({
          key: 'door',
          value: strings('error.form.invalidCodeDoor'),
        });
      }

      if (!isValidPopulation(city.trim())) {
        error.push({
          key: 'city',
          value: strings('register.error.invalidCity'),
        });
      }

      if (!isValidNumber(number.trim())) {
        error.push({
          key: 'number',
          value: strings('register.error.invalidNumber'),
        });
      }

      if (!isValidPostalCode(postalCode.trim())) {
        error.push({
          key: 'postalCode',
          value: strings('register.error.invalidPostalCode'),
        });
      }

      if (!province || province === '') {
        error.push({
          key: 'province',
          value: strings('register.error.invalidPostalCode'),
        });
      }
    }

    if (!isValidObject(scheduleDays)) {
      return strings('scheduleReservation.error.noSelectDay');
    }

    if (!isValidObject(scheduleHours)) {
      return strings('scheduleReservation.error.noSelectHours');
    }

    if (!getFindElement(delivery.timeslots, scheduleHours)) {
      return strings('scheduleReservation.error.noSelectDay');
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return '';
  };

  static formCheckoutStepTwo = props => {
    const { cardCVV, cardExpireDate, cardHolder, cardNumber, cardSelected } =
      props;
    const error = [];

    // Check card selected
    if (!cardSelected) {
      return strings('checkout.error.selectCard');
    }

    // Check New Card form
    if (cardSelected === '0') {
      //if (!isValidName(cardHolder.trim())) {
      //error.push({ key: 'cardHolder', value: strings('checkout.error.invalidCardHolder') });
      //}

      if (!isValidCardNumber(cardNumber.trim(), 16)) {
        error.push({
          key: 'cardNumber',
          value: strings('checkout.error.invalidCardNumber'),
        });
      }

      if (!isValidCardExpirationDate(cardExpireDate)) {
        error.push({
          key: 'cardExpireDate',
          value: strings('checkout.error.invalidCardExpirationDate'),
        });
      }

      if (!isValidCardCVV(cardCVV)) {
        error.push({
          key: 'cardCVV',
          value: strings('checkout.error.invalidCardCVV'),
        });
      }
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return '';
  };

  static formCheckoutStepTwoPaytpv = props => {
    const { cardSelected } = props;
    if (!cardSelected) {
      return strings('checkout.error.selectCard');
    }

    return '';
  };

  static formContact = props => {
    const {
      accessToken,
      checkBoxTerms,
      email,
      message,
      name,
      option,
      option2,
      phone,
      surname,
    } = props;

    const error = [];

    if (!isValidName(name.trim())) {
      error.push({ key: 'name', value: strings('register.error.invalidName') });
    }

    if (!isValidName(surname.trim())) {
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

    if (!isValidPhone(phone.trim())) {
      error.push({
        key: 'phone',
        value: strings('register.error.invalidPhone'),
      });
    }

    if (!option || option === '') {
      error.push({
        key: 'option',
        value: strings('contact.error.noOptionSelected'),
      });
    }

    if (option === '1' && option2 === '') {
      error.push({
        key: 'option2',
        value: strings('contact.error.noOptionSelected'),
      });
    }

    if (!isValidString(message)) {
      error.push({
        key: 'message',
        value: strings('contact.error.invalidMessage'),
      });
    }

    if (!accessToken && !isChecked(checkBoxTerms)) {
      error.push({
        key: 'checkBoxTerms',
        value: strings('register.error.noCheckBoxTermsChecked'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formPinCode = pinCode => {
    const error = [];

    if (!isValidName(pinCode.trim())) {
      error.push({ key: 'pincode', value: strings('error.form.invalidCode') });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formCustomerInfo = props => {
    const {
      phone,
      name,
      surname,
      email,
      password,
      passwordNew,
      passwordNewRepeat,
      phoneCode,
    } = props;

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

    if (!password && passwordNew && passwordNewRepeat) {
      error.push({
        key: 'password',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    if (
      password &&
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

    // Validation OK
    return null;
  };

  static formFastPass = props => {
    const { schedulePeople, scheduleHours } = props;
    const error = [];

    if (
      schedulePeople === null ||
      schedulePeople === 0 ||
      schedulePeople === undefined
    ) {
      error.push({
        key: 'error',
        value: strings('login.error.invalidEmailFormat'),
      });
    }

    if (
      scheduleHours === null ||
      scheduleHours === 0 ||
      scheduleHours === undefined
    ) {
      error.push({
        key: 'error',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formLogin = props => {
    const { username, phone, phoneCode } = props;
    const error = [];

    if (!isValidEmail(username.trim()) && !phone) {
      error.push({
        key: 'username',
        value: strings('login.error.invalidEmailFormat'),
      });
    }

    if (phone && !username) {
      const { isValid } = validationPhone(phone, { country: phoneCode });

      if (!isValid) {
        error.push({ key: 'phone', value: strings('error.form.invalidPhone') });
      }
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formLoginPassword = props => {
    const { username, password } = props;
    const error = [];

    if (!isValidPassword(password)) {
      error.push({
        key: 'password',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formLoginDinoBP = props => {
    const { cardNumber, username, password } = props;

    const error = [];

    if (!isValidCardNumber(cardNumber.trim(), 0)) {
      error.push({
        key: 'cardNumber',
        value: strings('dinoBP.error.invalidCardNumber'),
      });
    }

    if (!isValidString(username.trim())) {
      error.push({
        key: 'username',
        value: strings('login.error.invalidEmailFormat'),
      });
    }

    if (!isValidPassword(password)) {
      error.push({
        key: 'password',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formNewCard = props => {
    const { cardCVV, cardExpireDate, cardHolder, cardNumber } = props;
    const error = [];

    // if (!isValidName(cardHolder.trim())) {
    //   error.push( { key: 'cardHolder', value: strings('checkout.error.invalidCardHolder') });
    // }

    if (!isValidCardNumber(cardNumber.trim(), 16)) {
      error.push({
        key: 'cardNumber',
        value: strings('checkout.error.invalidCardNumber'),
      });
    }

    if (!isValidCardExpirationDate(cardExpireDate)) {
      error.push({
        key: 'cardExpireDate',
        value: strings('checkout.error.invalidCardExpirationDate'),
      });
    }

    if (!isValidCardCVV(cardCVV)) {
      error.push({
        key: 'cardCVV',
        value: strings('checkout.error.invalidCardCVV'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formPassword = password => {
    const error = [];

    if (!isValidPassword(password)) {
      error.push({
        key: 'password',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formPostalCode = postalCode => {
    if (!isValidPostalCode(postalCode.trim())) {
      return [
        {
          key: 'postalCode',
          value: strings('postalCode.error.invalidPostalCode'),
        },
      ];
    }

    // Validation OK
    return null;
  };

  static formRegister = props => {
    const {
      name,
      surname,
      email,
      phone,
      birthDate,
      password,
      address,
      city,
      postalCode,
      postalCodeRegister,
      province,
      checkBoxTerms,
      phoneCode,
    } = props;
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

    if (!isValidPhone(phone.trim())) {
      error.push({
        key: 'phone',
        value: strings('register.error.invalidPhone'),
      });
    }

    /*    if (!birthDate) {
      error.push( { key: 'birthDate', value: strings('register.error.invalidBirthDate') });
    }

    let age = Utils.getBirthDateFromDate(birthDate);
    if (age < 18) {
      error.push( { key: 'birthDate', value: strings('register.error.invalidBirthDateAge') });
    }*/

    if (!isValidPassword(password)) {
      error.push({
        key: 'password',
        value: strings('login.error.invalidPasswordLength'),
      });
    }

    // if (!isValidPasswordCoincidence(password, passwordRepeat)) {
    //   return strings('register.error.invalidPasswordCoincidence')
    // }

    /*if (!isValidString(address.trim())) {
      error.push({ key: 'address', value: strings('register.error.invalidAddress') });
    }

    if (!isValidString(city.trim())) {
      error.push({ key: 'city', value: strings('register.error.invalidCity') });
    }*/

    if (!isValidPostalCode(postalCode.trim())) {
      error.push({
        key: 'postalCode',
        value: strings('register.error.invalidPostalCode'),
      });
    }

    /*if (!province || province === '') {
      error.push({ key: 'province', value: strings('register.error.noProvinceSelected') });
    }*/

    if (!isChecked(checkBoxTerms)) {
      error.push({
        key: 'checkBoxTerms',
        value: strings('register.error.noCheckBoxTermsChecked'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formRememberPassword = email => {
    if (!isValidEmail(email.trim())) {
      return [
        { key: 'email', value: strings('login.error.invalidEmailFormat') },
      ];
    }

    // Validation OK
    return null;
  };

  static formShop = shop => {
    if (!shop || shop === '') {
      return [
        {
          key: 'shopSelected',
          value: strings('postalCode.error.noShopSelected'),
        },
      ];
    }
  };

  static formSearchShop = (
    addressOrPostalCode,
    idCitySelect,
    idIslandSelect,
  ) => {
    const error = [];
    if (!idIslandSelect || idIslandSelect === '') {
      error.push({
        key: 'idIslandSelect',
        value: strings('shop.error.noIslandSelected'),
      });
    }

    if (
      (!idCitySelect || idCitySelect === '') &&
      (!addressOrPostalCode || addressOrPostalCode === '')
    ) {
      error.push({
        key: 'idCitySelect',
        value: strings('shop.error.noLocationOrPostalCodeSelected'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    return '';
  };

  static formSponsored = props => {
    const { checkBoxTerms, email, message, name } = props;

    const error = [];

    if (!isValidName(name.trim())) {
      error.push({ key: 'name', value: strings('register.error.invalidName') });
    }

    if (!isValidEmail(email.trim())) {
      error.push({
        key: 'email',
        value: strings('login.error.invalidEmailFormat'),
      });
    }

    if (!isValidString(message)) {
      error.push({
        key: 'message',
        value: strings('contact.error.invalidMessage'),
      });
    }

    if (!isChecked(checkBoxTerms)) {
      error.push({
        key: 'checkBoxTerms',
        value: strings('register.error.noCheckBoxTermsChecked'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formWalletApplyAmount = ({ cardAmountToApply }) => {
    if (!isValidCardAmount(cardAmountToApply)) {
      return [
        { key: 'cardAmountToApply', value: strings('wallet.error.amount') },
      ];
    }

    // Validation OK
    return null;
  };

  static formWishListCreate = listName => {
    if (!isValidName(listName.trim())) {
      return [
        { key: 'listName', value: strings('lists.error.invalidListName') },
      ];
    }

    // Validation OK
    return null;
  };

  static formWishListShare = emailToShare => {
    if (!isValidEmail(emailToShare.trim())) {
      return [
        {
          key: 'emailToShare',
          value: strings('login.error.invalidEmailFormat'),
        },
      ];
    }

    // Validation OK
    return null;
  };

  static formWishListSubscribe = props => {
    const error = [];
    const { optionDaySelected, optionSubscribeSelect } = props;

    if (!optionDaySelected || optionDaySelected === '0') {
      error.push({
        key: 'optionDaySelected',
        value: strings('lists.error.selectDay'),
      });
    }

    if (!optionSubscribeSelect || optionSubscribeSelect === '0') {
      error.push({
        key: 'optionSubscribeSelect',
        value: strings('lists.error.selectTheFrequency'),
      });
    }

    if (error.length !== 0) {
      return error;
    }

    // Validation OK
    return null;
  };

  static formRatingHomeService = props => {
    const error = [];
    const { dataRating, checkBoxRate, comments } = props;

    dataRating.map((item, index) => {
      let rate = checkBoxRate && checkBoxRate[index] ? checkBoxRate[index] : '';
      let comment = comments && comments[index] ? comments[index] : '';
      let requiredQuestion = getRequiredQuestion(item);

      if (requiredQuestion) {
        if (rate === '' && comment === '') {
          error.push(true);
          return;
        }
      }

      error.push(false);
    });
    return error;
  };
}
