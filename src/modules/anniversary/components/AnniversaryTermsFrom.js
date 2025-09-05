import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

// Resources
import Color from '../../../resources/values/Color';
import {Buttons, Forms, Style, Texts} from '../../../resources/styles';
import {Button} from 'react-native-elements';
import {strings} from '../../../resources/locales/i18n';
import {
  CheckBoxItem,
  LinkLegal,
  LinkLegalBySeparator,
  TextInputLayoutItem,
} from '../../../components';
import TextInputLayoutPickerItem from '../../../components/TextInputLayoutPickerItem';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {LinkLegalSeparator} from '../../../services/app/AppTypes';


const AnniversaryTermsFrom = (props) => {
  const {
    dniValue,
    phoneValue,
    checkBoxNews,
    checkBoxTerms,
    checkBoxTernsText,
    titleButton,
    isLoading,
    onSubmit,
    error,
    onValueChange,
    islands,
    idIslandSelect,
    showNewsletters,
    onPressLegal
  } = props

  return(
    <KeyboardAwareScrollView
      contentContainerStyle={{ width: '100%', alignItems: 'center' }}
      extraScrollHeight={Style.PADDING2}
      keyboardShouldPersistTaps={'handled'}
    >
      <View style={styles.container} >

        <View style={Forms.width12}>
          <Text style={ [Texts.titleBig, Texts.textColorPrimary, Texts.alignLeft, {fontWeight: 'normal', marginBottom: 0}] }>
            {strings('anniversary.completeYourData')}
          </Text>
        </View>


        {/* DNI */}
        <TextInputLayoutItem
          reference={(input) => this.name = input}
          placeholder={strings('placeholder.dni')}
          value={dniValue}
          field={'dni'}
          autoCapitalize={'none'}
          returnKey={'next'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.name) ? this.name.focus() : {}}
          onSubmitting={() => (this.surname) ? this.surname.focus() : {}}
        />

        {/* Phone */}
        <TextInputLayoutItem
          reference={(input) => this.phone = input}
          placeholder={strings('placeholder.phone')}
          value={phoneValue}
          field={'phone'}
          autoCapitalize={'none'}
          returnKey={'next'}
          keyboardType={'numeric'}
          error={error}
          onValueChange={onValueChange}
          onPressCurrent={() => (this.phone) ? this.phone.focus() : {}}
          onSubmitting={() => (this.password) ? this.password.focus() : {}}
        />

        {/* Island */}
        <TextInputLayoutPickerItem
          data={islands}
          idSelect={idIslandSelect}
          error={error}
          field={'idIslandSelect'}
          selectedColor={Color.second}
          onChange={onValueChange}
        />


        {/* CheckBoxNews */}
        { showNewsletters ?
        <CheckBoxItem
          textStyle={Forms.checkBoxNormalText}
          text={strings('placeholder.checkBoxNews')}
          value={checkBoxNews}
          onPress={() => onValueChange('newsletters', !checkBoxNews)}
        />
        :
          <View/>
        }

        {/* CheckBoxTerns */}
        <CheckBoxItem
          field={"acceptAnniversary2020"}
          error={error}
          value={checkBoxTerms}
          onPress={() => onValueChange('acceptAnniversary2020', !checkBoxTerms)}
          textComponent={
            <LinkLegalBySeparator
              legalText={checkBoxTernsText}
              separatorStart={LinkLegalSeparator.START}
              separatorEnd={LinkLegalSeparator.END}
              onPressLink={() => onPressLegal()}
              textStyle={[Forms.checkBoxText, Texts.textSmall,Forms.checkBoxNormalText]}
            />
          }
        />

        <Button
          title={isLoading ? '' : titleButton }
          containerViewStyle={Buttons.containerButtonAllWidth}
          buttonStyle={[Buttons.buttonPrimary]}
          textStyle={[styles.buttonText]}
          color={Color.white}
          loading={isLoading}
          onPress={() => isLoading ? {} : onSubmit() }
        />
      </View>

    </KeyboardAwareScrollView>
  )
}


const styles = StyleSheet.create({
  container:{
    width: '100%',
    padding: Style.PADDING,
  },
  containerButton:{
    width: '100%',
    padding: Style.PADDING
  }
});

export default AnniversaryTermsFrom;
