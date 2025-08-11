import React from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {Texts} from 'resources/styles/Texts';
import {Style} from 'resources/styles';


const PaperTicketPaymentDetails = (props) => {
  const {name} = props

  return(
    <View style={[styles.container]}>
      <Text style={[Texts.textNormalTicket]}>{name}</Text>
    </View>
  )
};


const styles = StyleSheet.create({
  container:{
    padding: Style.PADDING,
    paddingTop: 0,
    paddingLeft: 0,
    paddingBottom: 0,
    marginBottom: 0,
  },
});

export default PaperTicketPaymentDetails
