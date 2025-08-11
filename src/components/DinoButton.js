import React from 'react';
import { DinoSpacer } from './DinoSpacer';
import { DinoText } from './DinoText';
import Color from '../resources/values/Color';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';
import { buttonHeight } from '../resources/styles';
import { Loading } from './Loading';

export const ButtonType = {
  FULFILLED: 'fulfilled',
  OUTLINED: 'outlined',
  TEXT: 'text',
};

const styles = StyleSheet.create({
  buttonStyle: {
    borderRadius: 5,
    height: buttonHeight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  [ButtonType.FULFILLED]: {
    backgroundColor: Color.primary,
  },
  [ButtonType.OUTLINED]: {
    borderColor: Color.primary,
    borderWidth: 3,
  },
  [ButtonType.TEXT]: {},
  withIconDirection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fullWidth: { width: '100%' },

  fulfilledDisabled: {
    backgroundColor: Color.lightGrey,
  },
  outlinedDisabled: {
    borderColor: Color.lightGrey,
    borderWidth: 3,
  },
  textDisabled: {},
});

const buttonTextColorByType = {
  [ButtonType.OUTLINED]: Color.primary,
  [ButtonType.FULFILLED]: Color.white,
  [ButtonType.TEXT]: Color.primary,
};

const disbledStyleByType = {
  [ButtonType.OUTLINED]: styles.outlinedDisabled,
  [ButtonType.FULFILLED]: styles.fulfilledDisabled,
  [ButtonType.TEXT]: styles.textDisabled,
};

const disabledColorTextByType = {
  [ButtonType.OUTLINED]: Color.lightGrey,
  [ButtonType.FULFILLED]: Color.white,
  [ButtonType.TEXT]: Color.lightGrey,
};

const loadingSizeByOs = {
  ios: 'small',
  android: 14,
};

export const DinoButton = ({
  buttonText,
  type = ButtonType.FULFILLED,
  iconLeft,
  iconRight,
  onPress = () => {},
  buttonColor = '',
  buttonTextColor = '',
  centerText,
  textSize = 'p',
  fontWeight = '600',
  underlineText,
  disabled,
  loading = false,
  fullWidth = true,
  buttonStyle = {},
  textStyle = {},
  iconLeftMargin = 2,
  iconRightMargin = 2,
}) => {
  const textColor = disabled
    ? disabledColorTextByType[type]
    : buttonTextColorByType[type];
  return (
    <TouchableOpacity
      disabled={disabled || loading}
      style={[
        type !== ButtonType.TEXT ? styles.buttonStyle : {},
        !disabled ? styles[type] : {},
        iconLeft || iconRight ? styles.withIconDirection : null,
        buttonColor
          ? {
              ...(type === ButtonType.FULFILLED
                ? { backgroundColor: buttonColor }
                : { borderColor: buttonColor }),
            }
          : null,
        fullWidth ? styles.fullWidth : {},
        buttonStyle,
        disabled ? disbledStyleByType[type] : {},
      ]}
      onPress={onPress}>
      {loading ? (
        <Loading
          size={loadingSizeByOs[Platform.OS]}
          color={
            buttonTextColor ||
            (type === ButtonType.OUTLINED ? Color.primary : Color.white)
          }
          transparent={false}
        />
      ) : (
        <>
          {iconLeft ? (
            <>
              {iconLeft}
              <DinoSpacer horizontal size={iconLeftMargin} />
            </>
          ) : null}
          <DinoText
            color={buttonTextColor || textColor || Color.primary}
            size={textSize}
            fontWeight={fontWeight}
            underline={underlineText}
            center={centerText}
            styles={textStyle}>
            {buttonText}
          </DinoText>
          {iconRight ? (
            <>
              <DinoSpacer horizontal size={iconRightMargin} />
              {iconRight}
            </>
          ) : null}
        </>
      )}
    </TouchableOpacity>
  );
};
