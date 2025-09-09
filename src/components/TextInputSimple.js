import React, { memo, useMemo, useCallback } from 'react';
import { Text, TextInput, TouchableWithoutFeedback, View } from 'react-native';
// Resources
import { Forms, Style } from '../resources/styles';
import Color from '../resources/values/Color';

const TextInputSimple = memo(props => {
  const {
    reference,
    containerStyle,
    style,
    borderColor = Color.black,
    placeholder,
    value,
    field,
    autoCapitalize,
    returnKey,
    keyboardType,
    editable = true,
    maxLength,
    secureTextEntry,
    selectTextOnFocus,
    error,
    onValueChange,
    onPressCurrent,
    onSubmitting,
    textColor = Color.second,
    label,
    textContentType,
    autoComplete,
    autoFocus,
    uxcam,
  } = props;

  // Мемоизируем propUXCAM
  const propUXCAM = useMemo(() => uxcam ? {'uxcam-occlude': true} : {}, [uxcam]);

  // Мемоизируем обработку ошибок
  const errorInfo = useMemo(() => {
    let hasError = false;
    let elementError = '';

    if (error) {
      error.forEach(item => {
        if (item.key === field) {
          hasError = true;
          elementError = item;
        }
      });
    }

    return { hasError, elementError };
  }, [error, field]);

  // Мемоизируем цвета
  const colors = useMemo(() => {
    const isEditable = !editable ? Color.grayInputBorder : borderColor;
    const hasErrorColor = errorInfo.hasError ? Color.redError : isEditable;
    return { isEditable, hasErrorColor };
  }, [editable, borderColor, errorInfo.hasError]);

  // Мемоизируем стили
  const labelStyle = useMemo(() => ({
    marginBottom: Style.PADDING_LESS5,
    color: colors.hasErrorColor,
  }), [colors.hasErrorColor]);

  const inputStyle = useMemo(() => [
    Forms.inputLayoutTextSimple,
    { borderColor: colors.hasErrorColor },
    style,
    { color: textColor },
  ], [colors.hasErrorColor, style, textColor]);

  // Мемоизируем обработчики
  const handleChangeText = useCallback((text) => {
    onValueChange(field, text);
  }, [onValueChange, field]);

  return (
    <TouchableWithoutFeedback onPress={onPressCurrent}>
      <View style={[Forms.widthFull, containerStyle]}>
        <Text style={labelStyle}>
          {label}
        </Text>

        <TextInput
          ref={reference}
          refInner={field}
          style={inputStyle}
          placeholderTextColor={!editable && Color.grayInputBorder}
          underlineColorAndroid={'transparent'}
          autoCorrect={false}
          autoCapitalize={autoCapitalize}
          returnKeyType={returnKey}
          keyboardType={keyboardType || 'default'}
          secureTextEntry={secureTextEntry}
          selectTextOnFocus={selectTextOnFocus}
          maxLength={maxLength}
          placeholder={placeholder}
          defaultValue={value}
          editable={editable !== undefined ? editable : true}
          blurOnSubmit={false}
          onChangeText={handleChangeText}
          onSubmitEditing={onSubmitting}
          textContentType={textContentType}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          {...propUXCAM}
        />

        {renderInputLayoutError(errorInfo.hasError, errorInfo.elementError)}
      </View>
    </TouchableWithoutFeedback>
  );
});

const renderInputLayoutError = (error, elementError) => {
  if (error) {
    return (
      <View style={{ marginBottom: Style.PADDING }}>
        <Text style={Forms.inputLayoutTextErrorSimple}>
          {elementError.value}
        </Text>
      </View>
    );
  }

  // No error
  return <View />;
};

export { TextInputSimple };
