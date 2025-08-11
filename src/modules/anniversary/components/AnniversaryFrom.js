import React from 'react';
import {View, Text, StyleSheet} from 'react-native';

// Resources
import Color from '../../../resources/values/Color';
import {Buttons, Style, Texts} from '../../../resources/styles';
import {Button} from 'react-native-elements';
import {strings} from '../../../resources/locales/i18n';
import {TextInputLayoutItem} from '../../../components';


const AnniversaryFrom = (props) => {
  const { anniversaryCode, title, titleButton, isLoading, onValueChange, onSubmit, error, anniversaryHistory } = props

  return(
    <View style={styles.container}>
      <Text style={[Texts.title, styles.title]}>{title}</Text>

      <TextInputLayoutItem
        reference={(input) => this.name = input}
        placeholder={strings("anniversary.ticketCode")}
        value={anniversaryCode}
        field={'anniversaryRascaCode'}
        returnKey={'go'}
        onValueChange={onValueChange}
        onSubmitting={() => onSubmit()}
        error={error}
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

      {anniversaryHistory ?
        <View style={styles.containerDescription}>
          <Text style={[Texts.textNormal, Texts.alignJustify]}>{anniversaryHistory}</Text>
        </View>
        :
        <View/>
      }
    </View>
  )
}


const styles = StyleSheet.create({
  cellStyle: {
    borderColor: Color.second,
    borderRadius: 5,
    borderWidth: 3,
    marginRight: Style.PADDING_LESS2,
    marginLeft: Style.PADDING_LESS2,
    height: Style.ANNIVERSARY,
    width: Style.ANNIVERSARY
  },
  cellStyleFocused: {
    borderColor: Color.primary,
    borderRadius: 5,
    borderWidth: 3,
    marginRight: Style.PADDING_LESS2,
    marginLeft: Style.PADDING_LESS2,
    height: Style.ANNIVERSARY,
    width: Style.ANNIVERSARY
  },
  container:{
    padding: Style.PADDING,
    margin: Style.PADDING,
    alignItems:'center',
    borderWidth: 4,
    borderColor: Color.primary,
    borderRadius: 10,
  },
  containerDescription: {
    marginTop: Style.PADDING,
  },
  containerTitle: {
    alignItems: 'flex-start',
    width:'100%',
    marginBottom: Style.PADDING_LESS5,
    marginTop: Style.PADDING_LESS5,
  },
  title: {
    backgroundColor: Color.white,
    position: 'absolute',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    top: -15,
    marginBottom: 0,
    color: Color.primary
  },
  textStyle: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.second,
  }
});

export default AnniversaryFrom;
