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


const DiscountBPForm = (props) => {
  const {
    placeholder,
    value,
    error,
    isLoading,
    onPress,
    onValueChange,
  } = props;


  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, styles.container]  } >
        {/* Input */}
        <TextInputLayoutItem
          reference={(input) => this.name = input}
          borderColor={Color.primary}
          containerStyle={styles.containerTextInputLayout}
          style={{marginTop: 0}}
          placeholder={placeholder}
          value={value}
          field={'coupon'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          editable={!value}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name && !value) ? this.name.focus() : {}}
          onSubmitting={() => Keyboard.dismiss()}
        />

        {/* Button remove */}
        <Button
          title={!isLoading ? strings('button.remove') : ''}
          containerViewStyle={ [Buttons.containerButtonAllWidth, styles.containerButton] }
          buttonStyle={ [Buttons.buttonWhitePrimaryBorder, {height: ButtonSize.BUTTON_65, marginTop: 0}] }
          textStyle={ [Texts.textColorPrimary, styles.textButton] }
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
    // marginBottom: Style.PADDING,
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

export default DiscountBPForm;
