import React from 'react';
import {FlatList, Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {Texts} from 'resources/styles/Texts';
import Color from 'resources/values/Color';
import {Style} from 'resources/styles';


const PaperTicketBackPaper = (props) => {
  const { text } = props;

  return (
    <View style={styles.container}>
      <View style={styles.containerCenter}>
        <Text style={[Texts.textNormal, Texts.alignCenter, Texts.textColorPrimary]}>{text}</Text>
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  container:{
    padding: Style.PADDING,
    paddingTop: 0,
    paddingBottom: 0,
  },

  containerCenter:{
    marginTop: Style.PADDING,
    alignItems: 'center'
  },

});

export default PaperTicketBackPaper
