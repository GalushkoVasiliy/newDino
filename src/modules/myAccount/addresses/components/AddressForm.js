import React from 'react';
import {
  Image,
  Keyboard,
  Platform,
  Text,
  View
} from 'react-native';
import {Button} from 'react-native-elements';
// Components
import {CheckBoxItem, TextInputLayoutItem, TitleMyAccount} from '../../../../components';
import TextInputLayoutPickerItem from '../../../../components/TextInputLayoutPickerItem';
// Resources
import { Buttons, Forms, Texts } from '../../../../resources/styles/index';
import Color from '../../../../resources/values/Color';
import {strings} from '../../../../resources/locales/i18n';
import {Style} from '../../../../resources/styles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {localAssets} from "../../../../resources/assets/assets";
import {TextInputSimple} from "../../../../components/TextInputSimple";


const DEFAULT_TRANSLATION = {
  namePlaceholder: 'Name',
  surnamePlaceholder: 'Surname',
  addressPlaceholder: 'Address',
  cityPlaceholder: 'City',
  postalCodePlaceholder: 'Postal Code',
  provincePlaceholder: 'Province',
  phonePlaceholder: 'Phone',
  checkBoxDefaultBillingPlaceholder: 'Use as my main billing address by default',
  checkBoxDefaultShippingPlaceholder: 'Use as my main shipping address by default',
  saveButton: 'Save',
  title: ''
};

const AddressForm = (props) => {
  const {
    nameValue, surnameValue, addressValue, cityValue, postalCodeValue, provinceData, provinceValue, phoneValue,
    checkBoxDefaultBilling, checkBoxDefaultShipping, error, isLoading, onSubmit, onValueChange, floorValue, doorValue, numberValue,
    translation, containerStyle
  } = props;
  const string = handleTranslation(translation);

  return (
    <KeyboardAwareScrollView
      extraHeight={ Platform.OS === 'ios' ? 0 : Style.PADDING2 }
      extraScrollHeight={ Platform.OS === 'ios' ? Style.PADDING2 : 0 }
      enableOnAndroid={false}
    >
        <View style={ [Forms.widthFull, containerStyle] }>
          {/* Title */}
          <TitleMyAccount
            title={string.title ? string.title : ''}
          />

          {/* Name */}
          <TextInputSimple
            uxcam
            containerStyle={{ marginTop: Style.PADDING_LESS5}}
            reference={(input) => this.name = input}
            label={string.namePlaceholder + ' *'}
            value={nameValue}
            field={'name'}
            autoCapitalize={'none'}
            returnKey={'next'}
            placeholder={strings('placeholderTextSimple.name')}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.name) ? this.name.focus() : {}}
            onSubmitting={() => (this.surname) ? this.surname.focus() : {}}
          />

          {/* Surname */}
          <TextInputSimple
            uxcam
            reference={(input) => this.surname = input}
            label={string.surnamePlaceholder + ' *'}
            value={surnameValue}
            field={'surname'}
            autoCapitalize={'none'}
            returnKey={'next'}
            error={error}
            placeholder={strings('placeholderTextSimple.surname')}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.surname) ? this.surname.focus() : {}}
            onSubmitting={() => (this.address) ? this.address.focus() : {}}
          />

          {/* Address */}
          <TextInputSimple
            uxcam
            reference={(input) => this.address = input}
            label={string.addressPlaceholder + ' *'}
            value={addressValue}
            placeholder={strings('placeholderTextSimple.address')}
            field={'address'}
            autoCapitalize={'none'}
            returnKey={'next'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.address) ? this.address.focus() : {}}
            onSubmitting={() => (this.city) ? this.city.focus() : {}}
          />

          <View style={{ flexDirection: 'row', marginBottom: Style.PADDING_LESS5}}>
            <TextInputSimple
              uxcam
              placeholder={strings('placeholderTextSimple.number')}
              style={{ marginBottom: 0}}
              reference={(input) => this.number = input}
              label={strings('label.number') + ' *'}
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
            <TextInputSimple
              uxcam
              placeholder={strings('placeholderTextSimple.floor')}
              style={{ marginBottom: 0}}
              reference={(input) => this.floor = input}
              label={strings('label.floor')}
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
            <TextInputSimple
              uxcam
              placeholder={strings('placeholderTextSimple.door')}
              style={{ marginBottom: 0}}
              reference={(input) => this.door = input}
              label={strings('label.door')}
              value={doorValue}
              field={'door'}
              autoCapitalize={'none'}
              returnKey={'next'}
              error={error}
              onValueChange={onValueChange}
              onPressCurrent={() => Keyboard.dismiss()}
              containerStyle={{ flex: 1}}
            />
          </View>

          <View style={{ flexDirection: 'row'}} >
            {/* PostalCode */}
            <TextInputSimple
              uxcam
              placeholder={strings('placeholderTextSimple.postalCode')}
              reference={(input) => this.postalCode = input}
              label={string.postalCodePlaceholder + ' *'}
              value={postalCodeValue}
              field={'postalCode'}
              autoCapitalize={'none'}
              keyboardType={'numeric'}
              returnKey={'next'}
              error={error}
              onValueChange={onValueChange}
              onPressCurrent={() => (this.postalCode) ? this.postalCode.focus() : {}}
              onSubmitting={() => (this.phone) ? this.phone.focus() : {}}
              containerStyle={{ flex: 0.30, marginRight: Style.PADDING_LESS5}}
            />

            {/* city */}
            <TextInputSimple
              uxcam
              placeholder={strings('placeholderTextSimple.city')}
              reference={(input) => this.city = input}
              label={string.cityPlaceholder + ' *'}
              value={cityValue}
              field={'city'}
              autoCapitalize={'none'}
              returnKey={'next'}
              error={error}
              onValueChange={onValueChange}
              onPressCurrent={() => (this.city) ? this.city.focus() : {}}
              onSubmitting={() => (this.number) ? this.number.focus() : {}}
              containerStyle={{ flex: 0.70, marginLeft: Style.PADDING_LESS5}}
            />
            </View>


          {/* Province */}
          <TextInputLayoutPickerItem
            data={provinceData}
            idSelect={provinceValue}
            field={'provinceValue'}
            selectedColor={Color.second}
            error={error}
            onChange={onValueChange}
            label={strings('placeholder.province')+ ' *'}
            colorBorderLine={Color.black}
          />

          {/* Phone */}
          <TextInputSimple
            uxcam
            placeholder={strings('placeholderTextSimple.phoneHouse')}
            containerStyle={{ marginTop: Style.PADDING_LESS5}}
            reference={(input) => this.phone = input}
            label={string.phonePlaceholder + ' *'}
            value={phoneValue}
            field={'phone'}
            autoCapitalize={'none'}
            keyboardType={'numeric'}
            returnKey={'done'}
            error={error}
            onValueChange={onValueChange}
            onPressCurrent={() => (this.phone) ? this.phone.focus() : {}}
            onSubmitting={() => Keyboard.dismiss()}
          />

          <View style={{ marginTop: 10 }} />

          {renderError(error)}

          { renderSaveButton(isLoading, onSubmit, string.saveButton) }

          {/* CheckBoxDefaultBilling */}
          <View style={ Forms.checkBoxContainer }>

            <CheckBoxItem
              textStyle={Forms.checkBoxNormalText}
              text={string.checkBoxDefaultBillingPlaceholder}
              value={checkBoxDefaultBilling}
              onPress={() => onValueChange('isDefaultBilling', !checkBoxDefaultBilling)}
            />
          </View>

          {/* CheckBoxDefaultShipping */}
          <View style={ Forms.checkBoxContainer }>

            <CheckBoxItem
              textStyle={Forms.checkBoxNormalText}
              text={string.checkBoxDefaultShippingPlaceholder}
              value={checkBoxDefaultShipping}
              onPress={() => onValueChange('isDefaultShipping', !checkBoxDefaultShipping)}
            />
          </View>
        </View>
    </KeyboardAwareScrollView>
  );
};

const handleTranslation = (translation) => {
  if (typeof translation === 'undefined') return DEFAULT_TRANSLATION;
  return {
    namePlaceholder: (translation.namePlaceholder !== undefined) ?
      translation.namePlaceholder : DEFAULT_TRANSLATION.namePlaceholder,

    surnamePlaceholder: (translation.surnamePlaceholder !== undefined) ?
      translation.surnamePlaceholder : DEFAULT_TRANSLATION.surnamePlaceholder,

    addressPlaceholder: (translation.addressPlaceholder !== undefined) ?
      translation.addressPlaceholder : DEFAULT_TRANSLATION.addressPlaceholder,

    cityPlaceholder: (translation.cityPlaceholder !== undefined) ?
      translation.cityPlaceholder : DEFAULT_TRANSLATION.cityPlaceholder,

    provincePlaceholder: (translation.provincePlaceholder !== undefined) ?
      translation.provincePlaceholder : DEFAULT_TRANSLATION.provincePlaceholder,

    postalCodePlaceholder: (translation.postalCodePlaceholder !== undefined) ?
      translation.postalCodePlaceholder : DEFAULT_TRANSLATION.postalCodePlaceholder,

    phonePlaceholder: (translation.phonePlaceholder !== undefined) ?
      translation.phonePlaceholder : DEFAULT_TRANSLATION.phonePlaceholder,

    checkBoxDefaultBillingPlaceholder: (translation.checkBoxDefaultBillingPlaceholder !== undefined) ?
      translation.checkBoxDefaultBillingPlaceholder : DEFAULT_TRANSLATION.checkBoxDefaultBillingPlaceholder,

    checkBoxDefaultShippingPlaceholder: (translation.checkBoxDefaultShippingPlaceholder !== undefined) ?
      translation.checkBoxDefaultShippingPlaceholder : DEFAULT_TRANSLATION.checkBoxDefaultShippingPlaceholder,

    saveButton: (translation.saveButton !== undefined) ?
      translation.saveButton : DEFAULT_TRANSLATION.saveButton,

    title: (translation.title !== undefined) ?
      translation.title : DEFAULT_TRANSLATION.title
  };
};

const renderError = (error) => {
  if (error){
    return (
      <Text style={Forms.error}>
        {strings('placeholder.formError')}
      </Text>
    );
  }
  return <View/>
};

const renderSaveButton = (isLoading, onSubmit, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonPrimary ]}
      textStyle={ [Buttons.buttonText, Texts.textColorWhite] }
      color={Color.white}
      loading={isLoading}
      onPress={ !isLoading ? onSubmit : null }
    />
  );
};

export default AddressForm;
