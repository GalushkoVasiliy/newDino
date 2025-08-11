import React from 'react'
import {
  Image,
  Keyboard, Linking,
  Text, TouchableOpacity,
  View
} from 'react-native';
import {
  Button,
} from 'react-native-elements';
// Components
import {TextInputLayoutItem} from '../../../../components';

// Resources
import { strings } from '../../../../resources/locales/i18n';
import { Buttons, Forms, Style, Texts } from '../../../../resources/styles/index';
import Color from '../../../../resources/values/Color';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import Config from 'react-native-config';


const DinoBPForm = (props) => {
  const {
    usernameValue, passwordValue, onSubmit,
    onValueChange, error, isLoading, containerStyle,
    showPassword, setState, assets,
  } = props;

  return (
    <KeyboardAwareScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={[Forms.containerForm, Forms.width11, containerStyle]} >

        <Text style={[Texts.textNormal, {marginTop: Style.PADDING_LESS5, marginBottom: Style.PADDING_LESS5}]}>{strings('dinoBP.titleNoLoginBo')}</Text>

        {/* Username */}
        <TextInputLayoutItem
          reference={(input) => this.username = input}
          placeholder={strings('dinoBP.userDinoBP')}
          value={usernameValue}
          field={'username'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.username) ? this.username.focus() : {}}
          onSubmitting={() => (this.password) ? this.password.focus() : {}}
        />

        {/* Password */}
        <View style={{ width: "100%" }}>
          <TextInputLayoutItem
            reference={(input) => this.password = input}
            placeholder={strings('dinoBP.passwordDinoBP')}
            value={passwordValue}
            field={'password'}
            autoCapitalize={'none'}
            returnKey={'done'}
            secureTextEntry={!showPassword}
            selectTextOnFocus={true}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.password) ? this.password.focus() : {}}
            onSubmitting={() => {
              Keyboard.dismiss();
              if (usernameValue && passwordValue) onSubmit();
            }}
          />
          <TouchableOpacity
            style={Forms.viewEyesPassword}
            onPress={() => setState()} >
            <Image
              source={assets.eye}
              style={Forms.viewEyesPasswordImage}
            />
          </TouchableOpacity>
        </View>
        <View />

        {/* Buttons */}
        {renderLoginButton(strings('button.continue'), isLoading, onSubmit)}

        </View>
    </KeyboardAwareScrollView>
  );
};

DinoBPForm.defaultProps = {
  isIntoMyAccount: false
};

const renderLoginButton = (title, isLoading, onSubmit) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={Buttons.buttonPrimary}
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={ !isLoading ? onSubmit : null }
    />
  );
};

const renderRegisterButton = (title, onPress) => {
  return (
    <Button
      title={ title }
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={Buttons.buttonWhitePrimaryBorder}
      textStyle={ [Buttons.buttonTextBold, Texts.textColorPrimary] }
      onPress={ onPress }
    />
  );
};

export default DinoBPForm;
