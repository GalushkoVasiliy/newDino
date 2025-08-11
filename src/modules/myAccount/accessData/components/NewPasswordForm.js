import { Image, Keyboard, TouchableOpacity, View } from 'react-native';
import React, { Fragment } from 'react';
import {
  DinoButton,
  DinoSpacer,
  TextInputSimple,
} from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';
import { Forms, Style } from '../../../../resources/styles';
import { PasswordRecoveryMethodType } from '../../../../utils/managers';

export function NewPasswordForm({
  passwordValue,
  setState,
  state,
  errorPassword,
  onValueChange,
  assets,
  passwordNewValue,
  passwordNewRepeatValue,
  recoveryMethod,
  onSubmitPassword,
  isLoadingPassword,
}) {
  return (
    <View
      style={[
        Forms.containerForm,
        { width: '100%', marginTop: Style.PADDING_LESS5 },
      ]}>
      <View style={{ marginTop: Style.PADDING_LESS5 }} />

      {/* Password */}
      {recoveryMethod === PasswordRecoveryMethodType.CURRENT_PASSWORD && (
        <Fragment>
          <View style={{ width: '100%' }}>
            <TextInputSimple
              uxcam
              reference={input => (this.password = input)}
              label={strings('placeholder.passwordCurrent')}
              value={passwordValue}
              field={'password'}
              placeholder={strings('title.introduceYourPassword')}
              autoCapitalize={'none'}
              returnKey={'next'}
              secureTextEntry={!state.showPassword}
              selectTextOnFocus={true}
              error={errorPassword}
              onValueChange={onValueChange}
              onPressCurrent={() =>
                this.password ? this.password.focus() : {}
              }
              onSubmitting={() =>
                this.passwordNew ? this.passwordNew.focus() : {}
              }
            />
            <TouchableOpacity
              style={Forms.viewEyesPasswordSimple}
              onPress={() => setState('showPassword', !state.showPassword)}>
              <Image source={assets.eye} style={Forms.viewEyesPasswordImage} />
            </TouchableOpacity>
          </View>
          <DinoSpacer />
        </Fragment>
      )}

      {/* Password New */}
      <View style={{ width: '100%' }}>
        <TextInputSimple
          uxcam
          reference={input => (this.passwordNew = input)}
          label={strings('placeholder.passwordNew')}
          value={passwordNewValue}
          field={'passwordNew'}
          autoCapitalize={'none'}
          returnKey={'next'}
          secureTextEntry={!state.showNewPassword}
          selectTextOnFocus={true}
          placeholder={strings('placeholder.enterANewPassword')}
          error={errorPassword}
          onValueChange={onValueChange}
          onPressCurrent={() =>
            this.passwordNew ? this.passwordNew.focus() : {}
          }
          onSubmitting={() =>
            this.passwordNewRepeat ? this.passwordNewRepeat.focus() : {}
          }
        />

        <TouchableOpacity
          style={Forms.viewEyesPasswordSimple}
          onPress={() => setState('showNewPassword', !state.showNewPassword)}>
          <Image source={assets.eye} style={Forms.viewEyesPasswordImage} />
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: Style.PADDING_LESS5 }} />

      {/* Password New Repeat */}
      <View style={{ width: '100%' }}>
        <TextInputSimple
          uxcam
          reference={input => (this.passwordNewRepeat = input)}
          label={strings('placeholder.passwordNewRepeat')}
          value={passwordNewRepeatValue}
          field={'passwordNewRepeat'}
          autoCapitalize={'none'}
          placeholder={strings('placeholder.repeatNewPassword')}
          returnKey={'next'}
          secureTextEntry={!state.showRepeatNewPassword}
          selectTextOnFocus={true}
          error={errorPassword}
          onValueChange={onValueChange}
          onPressCurrent={() =>
            this.passwordNewRepeat ? this.passwordNewRepeat.focus() : {}
          }
          onSubmitting={() => {
            Keyboard.dismiss();
          }}
        />
        <TouchableOpacity
          style={Forms.viewEyesPasswordSimple}
          onPress={() =>
            setState('showRepeatNewPassword', !state.showRepeatNewPassword)
          }>
          <Image source={assets.eye} style={Forms.viewEyesPasswordImage} />
        </TouchableOpacity>
      </View>
      <DinoSpacer />
      <DinoButton
        fontWeight="400"
        textSize="p"
        buttonText={strings('myAccount.changePasswordTitle')}
        disabled={isLoadingPassword}
        loading={isLoadingPassword}
        onPress={() => !isLoadingPassword && onSubmitPassword()}
      />
    </View>
  );
}
