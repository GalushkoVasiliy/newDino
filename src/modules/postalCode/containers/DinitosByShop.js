import React from 'react';
import { connect } from 'react-redux';
import { TextReplacedBySeparator } from '../../../components/TextReplacedBySeparator';
import {
  TEXT_STRING_MATCH_REGEX,
  TEXT_VALUE_BY_SHIPPING_TYPE_REGEX,
  VALUE_BY_SHIPPING_TYPE,
  getCustomText,
  replaceText,
} from '../../../utils';

const shippingTypeEnable = (isEnable, value) => (isEnable ? value : '');

const dinitosNumberByShippingType = (
  dinitosProps = {
    deliveryDinitosEnable: false,
    deliveryDinitosLimit: '',
    pickupDinitosEnable: false,
    pickupDinitosLimit: '',
    pickupPointDinitosEnable: false,
    pickupPointDinitosLimit: '',
    boxOfficeDinitosEnable: false,
    boxOfficeDinitosLimit: '',
  },
) => {
  const {
    deliveryDinitosLimit,
    deliveryDinitosEnable,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
    boxOfficeDinitosEnable,
    boxOfficeDinitosLimit,
  } = dinitosProps;
  return {
    [VALUE_BY_SHIPPING_TYPE.DELIVERY_HOME]: shippingTypeEnable(
      deliveryDinitosEnable,
      deliveryDinitosLimit,
    ),
    [VALUE_BY_SHIPPING_TYPE.PICK_SHOP]: shippingTypeEnable(
      pickupDinitosEnable,
      pickupDinitosLimit,
    ),
    [VALUE_BY_SHIPPING_TYPE.PICK_POINT]: shippingTypeEnable(
      pickupPointDinitosEnable,
      pickupPointDinitosLimit,
    ),
    [VALUE_BY_SHIPPING_TYPE.BOX_OFFICE]: shippingTypeEnable(
      boxOfficeDinitosEnable,
      boxOfficeDinitosLimit,
    ),
  };
};

const replaceCustomValueByRegex = (part, customValuesToReplace = {}) => {
  const matchedValue = TEXT_VALUE_BY_SHIPPING_TYPE_REGEX.exec(part);
  if (matchedValue && Object.keys(customValuesToReplace).length) {
    part = part?.replace(
      TEXT_VALUE_BY_SHIPPING_TYPE_REGEX,
      customValuesToReplace[matchedValue[0]],
    );
  }
  return part;
};

const DinitosByShop = props => {
  const {
    dinitosTextMessage,
    deliveryDinitosLimit,
    deliveryDinitosEnable,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
  } = props;
  const { textReplaced } = replaceText(dinitosTextMessage);
  const matches = getCustomText(dinitosTextMessage);

  if (!textReplaced) {
    return null;
  }

  const finalText = textReplaced.replace(
    TEXT_STRING_MATCH_REGEX,
    (_, match) => matches[match],
  );

  const customDinitosValues = dinitosNumberByShippingType({
    deliveryDinitosLimit,
    deliveryDinitosEnable,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
  });

  return (
    <TextReplacedBySeparator
      text={finalText}
      customValuesToReplace={customDinitosValues}
      replaceMethod={replaceCustomValueByRegex}
    />
  );
};

const mapStateToProps = ({ AppReducer }) => {
  const {
    dinitosTextMessage,
    deliveryDinitosLimit,
    deliveryDinitosEnable,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
  } = AppReducer;
  return {
    dinitosTextMessage,
    deliveryDinitosLimit,
    deliveryDinitosEnable,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
  };
};
export default connect(mapStateToProps, null)(DinitosByShop);
