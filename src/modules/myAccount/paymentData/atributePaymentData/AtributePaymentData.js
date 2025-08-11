import Config from 'react-native-config';

export const configPaytpv = {
  initWithMerchantCode: Config.INIT_WITH_MERCHANT_CODE,
  terminal: Config.TERMINAL,
  password: Config.PASSWORD,
  jetId: Config.JET_ID
};

export const configMethodPay = {
  redsys: "redsys",
  paytpv: "paytpv"
};
