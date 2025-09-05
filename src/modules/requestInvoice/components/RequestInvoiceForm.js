import React from 'react';
import { Keyboard, Platform, StyleSheet, Text, View } from 'react-native';
import { Button } from '@rneui/themed';

// Components
import { TextInputLayoutItem } from 'components';

// Resources
import { Buttons, Forms, Style, Texts } from 'resources/styles';
import { strings } from 'resources/locales/i18n';
import Color from 'resources/values/Color';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';

const RequestInvoiceForm = props => {
  const {
    address,
    changeDataText,
    city,
    dni,
    email,
    error,
    isNew,
    loading,
    name,
    phone,
    postalCode,
    onSubmit,
    onValueChange,
  } = props;
  const inputBackgroundColor = isNew
    ? {}
    : { backgroundColor: Color.lightGrey };

  return (
    <KeyboardAwareScrollView
      extraHeight={Platform.OS === 'ios' ? 0 : Style.PADDING2}
      extraScrollHeight={Platform.OS === 'ios' ? Style.PADDING2 : 0}
      enableOnAndroid={false}>
      <View style={[Forms.widthFull, styles.container]}>
        {/* DNI */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.dni')}
          style={{ backgroundColor: Color.lightGrey }}
          value={dni}
          field={'dni'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.dni ? this.dni.focus() : {})}
          onSubmitting={() => (this.name ? this.name.focus() : {})}
          editable={false}
        />

        {/* Name */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.nameAndSurnames')}
          style={inputBackgroundColor}
          value={name}
          field={'name'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name ? this.name.focus() : {})}
          onSubmitting={() => (this.email ? this.email.focus() : {})}
          editable={isNew}
        />

        {/* Email */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.email')}
          value={email}
          field={'email'}
          autoCapitalize={'none'}
          returnKey={'done'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.email ? this.email.focus() : {})}
          onSubmitting={() => (this.address ? this.address.focus() : {})}
        />

        {/* Address */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.address')}
          style={inputBackgroundColor}
          value={address}
          field={'address'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.address ? this.address.focus() : {})}
          onSubmitting={() => (this.address2 ? this.address2.focus() : {})}
          editable={isNew}
        />

        {/* PostalCode */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.postalCode')}
          style={inputBackgroundColor}
          value={postalCode}
          field={'postalCode'}
          autoCapitalize={'none'}
          returnKey={'next'}
          keyboardType={'numeric'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() =>
            this.postalCode ? this.postalCode.focus() : {}
          }
          onSubmitting={() => (this.city ? this.city.focus() : {})}
          editable={isNew}
        />

        {/* City */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.city')}
          style={inputBackgroundColor}
          value={city}
          field={'city'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.city ? this.city.focus() : {})}
          onSubmitting={() => (this.phone ? this.phone.focus() : {})}
          editable={isNew}
        />

        {/* Province */}
        {/*<TextInputLayoutPickerItem
            data={provinceData}
            idSelect={province}
            field={'province'}
            error={error}
            selectedColor={Color.second}
            onChange={onValueChange}
            disabled={!isNew}
            backgroundColor ={Color.primary}
            disabledBackgroundColor={inputBackgroundColor}
          />*/}

        {/* Phone */}
        <TextInputLayoutItem
          placeholder={strings('placeholder.phone')}
          style={inputBackgroundColor}
          value={phone}
          field={'phone'}
          autoCapitalize={'none'}
          returnKey={'done'}
          keyboardType={'numeric'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.phone ? this.phone.focus() : {})}
          onSubmitting={() => Keyboard.dismiss()}
          editable={isNew}
        />

        {renderError(error)}

        {/* Message to change personal data */}
        <Text
          style={[
            Texts.textSmall,
            Texts.textColorGray,
            styles.changeTextStyle,
          ]}>
          {changeDataText}
        </Text>

        {/* Submit form */}
        <Button
          title={
            !loading ? strings('requestInvoice.textButtonSendInvoice') : ''
          }
          containerViewStyle={[
            Buttons.containerButtonAllWidth,
            { paddingTop: 10 },
          ]}
          buttonStyle={Buttons.buttonPrimary}
          titleStyle={[Buttons.buttonText, Texts.textColorWhite, {
            textAlign: 'center',
            width: '100%',
          }]}
          color={Color.white}
          loading={loading}
          loadingStyle={{
            width: '100%',
            textAlign: 'center',
          }}
          onPress={!loading ? onSubmit : null}
        />
      </View>
    </KeyboardAwareScrollView>
  );
};

const renderError = error => {
  if (error) {
    return <Text style={Forms.error}>{strings('placeholder.formError')}</Text>;
  }
  return <View />;
};

const styles = StyleSheet.create({
  changeTextStyle: {
    paddingTop: Style.PADDING,
  },
  container: {
    flex: 1,
    //margin: Style.PADDING
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    paddingBottom: Style.PADDING,
  },
});

export default RequestInvoiceForm;
