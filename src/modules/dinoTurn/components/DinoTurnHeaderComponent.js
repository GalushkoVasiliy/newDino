import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';
import {Texts} from 'resources/styles/Texts';
import {localAssets} from '../../../resources/assets/assets';
import {strings} from '../../../resources/locales/i18n';


const DinoTurnComponent = (props) => {

  return (
    <View style={styles.container}>

      {/* Title And Image */}
      <View style={styles.containerTitle} />

      {/* Current DinoTurn */}
      <View style={styles.containerCurrentTurn}>
        <Text style={[Texts.textNormal, Texts.alignCenter, {fontWeight: "800"}]}>{strings("dinoTurn.currentTurn")}</Text>
      </View>

      {/* Current DinoTurn */}
      <View style={styles.containerMyTurn}>
        <Text style={[Texts.textNormal, Texts.alignCenter, {fontWeight: "800"}]}>{strings("dinoTurn.yourTurn")}</Text>
      </View>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    margin: Style.PADDING,
    marginBottom: 0,
    marginTop: Style.PADDING2,
    borderRadius: 5,
  },
  containerCurrentTurn: {
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerTitle: {
    flex: 0.4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerMyTurn: {
    flex:0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default DinoTurnComponent;
