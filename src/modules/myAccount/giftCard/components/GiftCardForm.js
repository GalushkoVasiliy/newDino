import React from 'react';
import {Keyboard, Text, View} from 'react-native';
// Components
import {TextInputLayoutItem} from 'components';

// Resources
import {Forms, Style, Texts} from 'resources/styles';
import {strings} from 'resources/locales/i18n';

export const GiftCardForm = (props) => {
  const { card, error, onValueChange } = props;

  return (
    <View style={ [Forms.containerForm, Forms.widthFull, {marginBottom: 0}] } >
      {/* Title */}
      <View style={Forms.widthFull}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.textFontWeightBold] }>
          {strings('giftCard.titleCard')}
        </Text>
      </View>

      {/* Card number */}
      <TextInputLayoutItem
        reference={(input) => this.cardNumber = input}
        placeholder={strings('placeholder.cardGift')}
        value={card}
        field={'cardNumber'}
        autoCapitalize={'none'}
        returnKey={'done'}
        keyboardType={'numeric'}
        error={error}
        onValueChange={onValueChange}
        onPressCurrent={() => (this.cardNumber) ? this.cardNumber.focus() : {}}
        onSubmitting={() => Keyboard.dismiss()}
      />
    </View>
  )
};

export default GiftCardForm;