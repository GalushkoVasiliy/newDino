import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View
} from 'react-native';
import {Button,} from 'react-native-elements';
// Components
import {TextInputLayoutItem} from '../../../components';

// Resources
import {strings} from '../../../resources/locales/i18n';
import {Buttons, ButtonSize, Forms, Style, Texts} from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';


const DiscountForm = (props) => {
  const {
    couponValue,
    currentCoupon,
    error,
    isLoading,
    onPress,
    onValueChange,
  } = props;

  const buttonName  = currentCoupon ? strings('button.remove') : strings('button.validate');
  const placeholder = strings('placeholder.discountCoupon');
  const value = currentCoupon ? currentCoupon : couponValue;

  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, styles.container]  } >
        {/* Input */}
        <TextInputLayoutItem
          reference={(input) => this.discount = input}
          borderColor={Color.primary}
          containerStyle={styles.containerTextInputLayout}
          style={{marginTop: 0}}
          placeholder={placeholder}
          value={value}
          field={'coupon'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          editable={!currentCoupon}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.discount && !currentCoupon) ? this.discount.focus() : {}}
          onSubmitting={() => {
            Keyboard.dismiss();
            if (onPress) {
              onPress();
            }
          }}
        />

        {/* Button validate */}
        <Button
          title={!isLoading ? buttonName : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
          buttonStyle={ [Buttons.buttonWhitePrimaryBorder, {height: ButtonSize.BUTTON_65, marginTop: 0}] }
          titleStyle={ [Texts.textColorPrimary, styles.textButton] }
          color={Color.primary}
          loading={isLoading}
          onPress={ !isLoading ? onPress : null }
        />
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    marginBottom: 0,
  },
  containerButton: {
    flex: 0.35,
    marginLeft: Style.PADDING_LESS5,
  },
  containerInput: {
    flex: 0.65,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerTextInputLayout: {
    flex: 0.65
  },
  textButton: {
    fontWeight: 'bold'
  }
});

export default DiscountForm;
