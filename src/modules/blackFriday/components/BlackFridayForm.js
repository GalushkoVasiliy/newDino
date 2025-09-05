import React from 'react'
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  View
} from 'react-native';
import {
  Button,
  FormValidationMessage
} from 'react-native-elements';

// Components
import {TextInputLayoutItem} from '../../../components';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
// Resources
import { Buttons, Forms, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import {Style} from '../../../resources/styles';
import {strings} from '../../../resources/locales/i18n';

const BlackFridayForm = (props) => {

  const {
    onSubmit, onValueChange, onSelectIsland, error, isLoading, dataIslands, dataCities, idIslandSelect, idCitySelect
  } = props;

  return (
    <KeyboardAvoidingView
      behavior={ Platform.OS === 'ios' ? 'padding' : undefined }
    >
      <ScrollView
        contentContainerStyle={{ width: '100%', alignItems: 'center' }}
        scrollEnabled={false}
        keyboardDismissMode={'interactive'}
        keyboardShouldPersistTaps={'handled'}
      >
        <View style={[Forms.containerForm, Forms.width12, {marginBottom: 0}]} >
          {/* Title and instructions */}
          <View style={ [Forms.width12, {marginBottom: Style.PADDING}] }>
            <Text style={ [Texts.textNormal, Texts.textColorGray] }>{strings('blackFriday.hello')}</Text>
            <Text style={ [Texts.titleBig, Texts.textColorBlack, Texts.alignLeft, {marginTop: Style.PADDING, fontWeight: 'normal'}] }>{ strings('blackFriday.title') }</Text>
            <Text style={ [Texts.textNormal, Texts.textColorGray, {marginTop: Style.PADDING_LESS5}] }>{ strings('blackFriday.buyToys') }</Text>
            <Text style={ [Texts.textNormal, Texts.textColorGray, {marginTop: Style.PADDING}] }>{ strings('blackFriday.selectShop') }</Text>
          </View>

          {/** Select Island **/}
          <TextInputLayoutPickerItem
            data={dataIslands}
            idSelect={idIslandSelect}
            field={"idIslandSelect"}
            error={error}
            onChange={onSelectIsland}
            selectedColor={Color.black}
            backgroundColor={Color.orangeBlackFriday}
          />

          {/** Select Shop **/}
          <TextInputLayoutPickerItem
            data={dataCities}
            idSelect={idCitySelect}
            field={"idCitySelect"}
            error={error}
            onChange={onValueChange}
            selectedColor={Color.black}
            backgroundColor={Color.orangeBlackFriday}
          />

          {/* Bottom Fields */}
          { renderSendButton(isLoading, onSubmit, strings('button.search')) }

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const renderSendButton = (isLoading, onPress, title) => {
  return (
    <Button
      title={!isLoading ? title : ''}
      containerViewStyle={Buttons.containerButtonAllWidth}
      buttonStyle={ [Buttons.buttonPrimaryBlackFriday, {marginTop: Style.PADDING}] }
      textStyle={ [Buttons.buttonText, Texts.textColorBlack] }
      color={Color.black}
      loading={isLoading}
      onPress={isLoading ? () => { } : onPress}
    />
  );
};

export default BlackFridayForm;
