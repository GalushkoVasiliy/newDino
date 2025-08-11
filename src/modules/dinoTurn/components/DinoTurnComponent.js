import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';
import {Style} from 'resources/styles';
import Color from 'resources/values/Color';
import {Texts} from 'resources/styles/Texts';
import {strings} from '../../../resources/locales/i18n';
import {AsyncImage} from '../../../components';
import {localAssets} from '../../../resources/assets/assets';


const DinoTurnComponent = (props) => {

  const { title, current, imagesBaseHost, icon } = props

  return (
    <View style={styles.container}>

      {/* Title And Image */}
      <View style={styles.containerTitle}>
        <AsyncImage
          style={styles.image}
          source={{uri: `${imagesBaseHost}${icon}`}}
          resizeMode={'contain'}
          placeholderColor={Color.third}
          placeholderImage={localAssets.icDino}
        />
        <Text style={[Texts.title, Texts.textColorWhite, {marginBottom: 0}]}>{title}</Text>
      </View>

      {/* Current DinoTurn */}
      <View style={styles.containerCurrentTurn}>
        <Text style={[Texts.titleBiggerDinoTurn]}>{current}</Text>
      </View>

      {renderCurrentDinoTurn(props)}

    </View>
  )
}

const renderCurrentDinoTurn = (props) => {

  const { userTurn, onPress } = props

  if (userTurn){
    return(
      <View style={styles.containerMyTurn}>
        <Text style={[Texts.titleBiggerDinoTurn]}>{userTurn}</Text>
      </View>
    )
  }

  return (
    <View style={styles.containerButton}>
      <TouchableOpacity style={styles.button} onPress={() => onPress()}>
        <Text style={[Texts.textNormal, Texts.textColorWhite, Texts.alignCenter, {fontWeight: "600"}] }>{strings("dinoTurn.takeTurn")}</Text>
      </TouchableOpacity>
    </View>
  )

}

let itemHeight = 100;
const styles = StyleSheet.create({
  button :{
    backgroundColor: Color.primary,
    borderRadius: 10,
    height: '90%',
    width: '90%',
    alignItems: 'center',
    justifyContent: 'center'
  },
  container: {
    flex: 1,
    flexDirection: 'row',
    margin: Style.PADDING,
    marginBottom: Style.PADDING_LESS5,
    padding: Style.PADDING_LESS5,
    backgroundColor: Color.third,
    height: itemHeight,
    borderRadius: 5
  },
  containerButton: {
    flex: 0.3,
    alignItems: 'center',
    justifyContent: 'center'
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
    marginTop:Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  containerMyTurn: {
    flex:0.3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    width:'100%',
    height:'85%',
    tintColor: Color.greenTextShopPrimary,

  }
});

export default DinoTurnComponent;
