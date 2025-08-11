import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {getAsset} from 'resources/assets/assets';
import {Texts} from 'resources/styles/Texts';
import Color from 'resources/values/Color';
import {Style} from 'resources/styles';


const PaperTicketDetailsInformation = (props) => {

  const {afterPayText, merchantType, fillText} = props;

  return (
    <View style={styles.container}>
{/*      {containerInfoText("EMPLEADO", "0", "TICKET P.E.:", "009197")}
      {containerInfoText("FECHA:","20/01/2020", "HORA:", "09:20:02")}
      {containerInfoText("IMPORTE:","1,99")}
      {containerInfoText("TARJETA:","**********7")}
      {containerInfoText("CAPTURA CHIP / AUTORIZACION: 306841")}
      {containerInfoText("LABEL:","DEBIT MASTERCARD")}

      {containerInfoText("")}

      {containerInfoText("TITULAR")}
      {containerInfoText("ARC:","00", "ATC:", "018A")}
      {containerInfoText("AID:","A0000000041010")}
      {containerInfoText("AUTENTICACION:","Contactless movile EMV")}
      {containerInfoText("TARJETA INTERNACIONAL - ZONA NO EURO/RED")}
      {containerInfoText("COM. PE:","049567050")}
      {containerInfoText("TER. PE:","00004001")}
      {containerInfoText("SES. PE:","20012020126")}*/}

      <View style={styles.containerThanks}>
        <Text style={ [Texts.textNormalTicket, Texts.alignCenter] }>{afterPayText}</Text>
        <Text style={ [Texts.textNormalTicket, Texts.alignCenter] }>{merchantType} - {fillText}</Text>
      </View>
    </View>
  )
};

const containerInfoText = (title, description, title2, description2) => {
  if (title && title2){
    return (
      <View style={[styles.containerInfoText]}>
        <View style={styles.containerText}>
          <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{title} </Text>
          <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{description}</Text>
        </View>

        <View style={styles.containerText}>
          <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{title2} </Text>
          <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{description2}</Text>
        </View>

      </View>
    )
  }
  return(
    <View style={[styles.containerInfoText]}>
      <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{title} </Text>
      <Text style={ [Texts.textSmallTicket] } numberOfLines={1} >{description}</Text>
    </View>
  )
};


const styles = StyleSheet.create({
  container:{
    padding: Style.PADDING,
    paddingTop: Style.PADDING,
    paddingBottom: 0,
  },
  containerInfoText: {
    flexDirection: 'row',
  },
  containerText: {
    flex: 0.5,
    flexDirection: 'row',
  },
  containerThanks:{
    marginTop: Style.PADDING,
    alignItems: 'center',
    paddingBottom: Style.PADDING_LESS5,
  },
});

export default PaperTicketDetailsInformation