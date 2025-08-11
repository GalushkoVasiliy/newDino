import React from 'react'
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  Text,
  View
} from 'react-native';
import {Button} from 'react-native-elements';
// Components
import {CheckBoxItem, TextInputLayoutItem} from '../../../../components';

// Resources
import {localAssets} from '@assets/assets';
import {strings} from '../../../../resources/locales/i18n';
import {Buttons, Forms, Style, Texts} from '../../../../resources/styles/index';
import {MaxDigits} from '../../../checkout/CheckoutType';
import Color from '../../../../resources/values/Color';


const NewCardForm = (props) => {
  const {
    holder,
    number,
    expireDate,
    cvv,
    showCheckBox,
    checkBoxDefault,
    isLoading,
    error,
    onSubmit,
    onValueChange,
  } = props;

  return (
    <KeyboardAvoidingView
      //behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <View style={ [Forms.containerForm, Forms.widthFull, { alignItems: 'center' }] } >
        { renderCardsAccepted() }
        {/* Name */}
        {/*<TextInputLayoutItem*/}
          {/*containerStyle={styles.containerInput}*/}
          {/*reference={(input) => this.cardHolder = input}*/}
          {/*placeholder={strings('placeholder.cardHolder')}*/}
          {/*value={holder}*/}
          {/*field={'cardHolder'}*/}
          {/*autoCapitalize={'none'}*/}
          {/*returnKey={'next'}*/}
          {/*error={error}*/}
          {/*onValueChange={onValueChange}*/}
          {/*onPressCurrent={() => (this.cardHolder) ? this.cardHolder.focus() : {}}*/}
          {/*onSubmitting={() => (this.cardNumber) ? this.cardNumber.focus() : {}}*/}
        {/*/>*/}

        {/* Number */}
        <TextInputLayoutItem
          containerStyle={styles.containerInput}
          reference={(input) => this.cardNumber = input}
          placeholder={strings('placeholder.cardNumber')}
          value={number}
          field={'cardNumber'}
          autoCapitalize={'none'}
          keyboardType={'numeric'}
          maxLength={ MaxDigits.CARD_NUMBER }
          returnKey={'next'}
          error={error}
          onValueChange={ (props, text) => {
            if (text && (text.length === 4 || text.length === 9 || text.length === 14 || text.length === 19)) {
              text = text + ' '
            }
            onValueChange(props, text)
          }}
          onPressCurrent={() => (this.cardNumber) ? this.cardNumber.focus() : {}}
          onSubmitting={() => (this.cardExpireDate) ? this.cardExpireDate.focus() : {}}
        />

        <View style={ [Forms.width12, styles.containerInput, { flexDirection: 'row' }]} >
          {/* Expire Date */}
          <TextInputLayoutItem
            reference={(input) => this.cardExpireDate = input}
            containerStyle={{ flex: 1, marginRight: Style.PADDING_LESS5}}
            placeholder={strings('placeholder.cardExpireDate')}
            value={expireDate}
            field={'cardExpireDate'}
            autoCapitalize={'none'}
            returnKey={'next'}
            keyboardType={'numeric'}
            maxLength={ MaxDigits.EXPIRE_DATE }
            error={error}
            onValueChange={ (props, text) => {
              if (text && text.length === 2 && parseInt(text) > 12) {
                text = '12'
              }
              if (text && text.length === 2) {
                text = text + '/';
              }

              onValueChange(props, text)
            }}
            onPressCurrent={() => (this.cardExpireDate) ? this.cardExpireDate.focus() : {}}
            onSubmitting={() => (this.cardNumber) ? this.cardNumber.focus() : {}}
          />

          {/* CVV */}
          <TextInputLayoutItem
            reference={(input) => this.cardCVV = input}
            containerStyle={{ flex: 1, marginLeft: Style.PADDING_LESS5}}
            placeholder={strings('placeholder.cardCVV')}
            value={cvv}
            field={'cardCVV'}
            autoCapitalize={'none'}
            returnKey={'done'}
            keyboardType={'numeric'}
            error={error}
            maxLength={ MaxDigits.CVV_NUMBER }
            onValueChange={onValueChange}
            onPressCurrent={() => (this.cardCVV) ? this.cardCVV.focus() : {}}
            onSubmitting={() => Keyboard.dismiss()}
          />

        </View>

        {/* CheckBoxNews */}
        {
          (showCheckBox === true) &&
          <View>
            <View style={ [Forms.checkBoxContainer, {justifyContent: 'flex-end', alignItems: 'flex-end'}] }>
              <View style={ Forms.checkBox }>
                <CheckBoxItem
                  containerStyle={{marginTop: 0}}
                  textStyle={styles.textCheckBox}
                  value={checkBoxDefault}
                  onPress={() => onValueChange('cardDefault', !checkBoxDefault)}
                />
              </View>

              <Text style={ [Forms.checkBoxText, {color: Color.gray, alignSelf: 'center', marginTop: 20}] }>
                {strings("checkout.saveThisCard")}
              </Text>
            </View>
            <Text style={ styles.textAddNewCard }>{strings('checkout.messageAddNewCard')}</Text>
          </View>
        }

        {/* Buttons */}
        {/*{ renderSaveButton(isLoading, onSubmit, strings('button.saveCard')) }*/}

        {/* Text */}
        {/*<Text style={ styles.textAddNewCard }>{strings('checkout.messageAddNewCard')}</Text>*/}
      </View>
    </KeyboardAvoidingView>
  );
};

NewCardForm.defaultProps = {
  showCheckBox: true
};

const renderCardsAccepted = () => {
  return (
    <View style={ styles.containerCards }>
      <Text style={ [Texts.textNormal, Texts.textColorGray, { marginRight: 10 }] }>{strings('label.cardsAccepted')}</Text>
      <Image
        style={styles.image}
        source={localAssets.imgMasterCard}
        resizeMode={'contain'}
      />
      <Image
        style={styles.image}
        source={localAssets.imgVisa}
        resizeMode={'contain'}
      />
    </View>
  );
};

const renderSaveButton = (isLoading, onSubmit, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonWhitePrimaryBorder, {marginTop: 0}]}
      textStyle={ [Buttons.buttonText, Texts.textColorPrimary] }
      color={Color.primary}
      loading={isLoading}
      onPress={ !isLoading ? onSubmit : null }
      // disabled={ !(usernameValue && passwordValue) }
    />
  );
};

const imageSize = 30;
const styles = StyleSheet.create({
  containerCards: {
    width: '100%',
    alignItems: 'center',
    flexDirection: 'row',
  },
  containerInput: {
    width: '100%'
  },
  image: {
    width: imageSize,
    height: imageSize,
    marginLeft: 10,
    marginRight: 10,
  },
  textAddNewCard: {
    color: Color.gray,
    marginTop: 15,
    paddingTop: 0,
    paddingLeft: 10,
    paddingRight: 10,
    paddingBottom: 10
  }
});

export default NewCardForm;
