import React from 'react';
import { Image, Keyboard, TouchableOpacity, View } from 'react-native';
// Components
import { TextInputLayoutItem } from 'components';

// Resources
import { Forms } from '../../../../resources/styles';
import { strings } from 'resources/locales/i18n';
import Color from '../../../../resources/values/Color';

export const CardDataForm = (props) => {
  const { card, cardLength, error, isCardNumberFromScanning, onValueChange, password, showPassword, setState, assets, pinRequired } = props;
  return (
    <View style={[Forms.containerForm, Forms.widthFull, { marginBottom: 0, marginTop: 40 }]} >
      <View style={Forms.widthFull}>
        {/* Card number */}
        <TextInputLayoutItem
          reference={(input) => this.cardNumber = input}
          placeholder={strings('wallet.cardNumber')}
          value={card}
          field={'cardNumber'}
          autoCapitalize={'none'}
          returnKey={'done'}
          keyboardType={'numeric'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.cardNumber) ? this.cardNumber.focus() : {}}
          onSubmitting={() => Keyboard.dismiss()}
          maxLength={cardLength}
          editable={!isCardNumberFromScanning}
          style={{ backgroundColor: isCardNumberFromScanning ? Color.lightGrey : Color.white }}
        />
      </View>

      {/* Password */}
      {pinRequired ?
        <View style={{ width: "100%" }}>
          <TextInputLayoutItem
            reference={(input) => this.password = input}
            placeholder={strings('wallet.cardPIN')}
            value={password}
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
            }}
            maxLength={4}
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
        :
        <View />
      }
    </View >
  )
};

export default CardDataForm;
