import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  View
} from 'react-native';
// Components
import {CheckBoxItem, TextInputLayoutItem} from '../../../components';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
// Resources
import { strings } from '../../../resources/locales/i18n';
import {Forms, Style} from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import {TextInputSimple} from "../../../components/TextInputSimple";


const NewAddressForm = (props) => {
  const {
    addressValue,
    cityValue,
    changePostCode,
    safeAddress,
    nameValue,
    phoneValue,
    surnameValue,
    postalCodeValue,
    provinceValue,
    provinceData,
    error,
    onValueChange,
    doorValue,
    floorValue,
    numberValue
  } = props;

  return (
    <KeyboardAvoidingView
      //behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, Forms.widthFull, { alignItems: 'center', marginBottom: 0 }] } >

        {/* Name */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.name = input}
          placeholder={strings('placeholder.name')}
          value={nameValue}
          field={'name'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name) ? this.name.focus() : {}}
          onSubmitting={() => (this.surname) ? this.surname.focus() : {}}
        />

        {/* Surname */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.surname = input}
          placeholder={strings('placeholder.surname')}
          value={surnameValue}
          field={'surname'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.surname) ? this.surname.focus() : {}}
          onSubmitting={() => (this.address) ? this.address.focus() : {}}
        />

        {/* Address */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.address = input}
          placeholder={strings('placeholder.address')}
          value={addressValue}
          field={'address'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.address) ? this.address.focus() : {}}
          onSubmitting={() => (this.city) ? this.city.focus() : {}}
        />

        <View style={{ flexDirection: 'row', marginBottom: Style.PADDING_LESS5}}>
          <TextInputLayoutItem
            uxcam
            label={strings('placeholderTextSimple.number')}
            style={{ marginBottom: 0}}
            reference={(input) => this.number = input}
            placeholder={strings('label.number')}
            value={numberValue}
            field={'number'}
            autoCapitalize={'none'}
            returnKey={'next'}
            keyboardType={'numeric'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => Keyboard.dismiss()}
            containerStyle={{ flex: 1}}
          />
          <TextInputLayoutItem
            uxcam
            label={strings('placeholderTextSimple.floor')}
            style={{ marginBottom: 0}}
            reference={(input) => this.floor = input}
            placeholder={strings('label.floor')}
            value={floorValue}
            field={'floor'}
            autoCapitalize={'none'}
            returnKey={'next'}
            keyboardType={'numeric'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => Keyboard.dismiss()}
            containerStyle={{ flex: 1, marginHorizontal: Style.PADDING_LESS5}}
          />
          <TextInputLayoutItem
            uxcam
            label={strings('placeholderTextSimple.door')}
            style={{ marginBottom: 0}}
            reference={(input) => this.door = input}
            placeholder={strings('label.door')}
            value={doorValue}
            field={'door'}
            autoCapitalize={'none'}
            returnKey={'next'}
            keyboardType={'numeric'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => Keyboard.dismiss()}
            containerStyle={{ flex: 1}}
          />
        </View>

        <View style={{ flexDirection: 'row'}} >
        {/* PostalCode */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.postalCode = input}
          placeholder={strings('placeholder.postalCode')}
          style={{backgroundColor: changePostCode ? Color.lightGrey : Color.white }}
          value={postalCodeValue}
          field={'postalCode'}
          autoCapitalize={'none'}
          keyboardType={'numeric'}
          returnKey={'done'}
          error={error}
          editable={!changePostCode}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.postalCode) ? this.postalCode.focus() : {}}
          onSubmitting={() => Keyboard.dismiss()}
          containerStyle={{ flex: 0.30, marginRight: Style.PADDING_LESS5}}
        />

        {/* City */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.city = input}
          placeholder={strings('placeholder.city')}
          value={cityValue}
          field={'city'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.city) ? this.city.focus() : {}}
          onSubmitting={() => (this.postalCode) ? this.postalCode.focus() : {}}
          containerStyle={{ flex: 0.70, marginLeft: Style.PADDING_LESS5}}
        />
        </View>

        {/* Province */}
        <TextInputLayoutPickerItem
          data={provinceData}
          idSelect={provinceValue}
          field={'province'}
          selectedColor={Color.second}
          error={error}
          onChange={onValueChange}
          backgroundColor={Color.primary}
        />

        {/* Phone */}
        <TextInputLayoutItem
          uxcam
          reference={(input) => this.phone = input}
          placeholder={strings('placeholder.phone')}
          value={phoneValue}
          field={'phone'}
          autoCapitalize={'none'}
          keyboardType={'numeric'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.phone) ? this.phone.focus() : {}}
          onSubmitting={() => (this.address) ? this.address.focus() : {}}
        />

        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={ strings("button.saveThisNewAddressInMyAddressBook")}
          value={safeAddress}
          onPress={() => onValueChange('safeAddress', !safeAddress)}
        />
      </View>
    </KeyboardAvoidingView>
  );
};

export default NewAddressForm;
