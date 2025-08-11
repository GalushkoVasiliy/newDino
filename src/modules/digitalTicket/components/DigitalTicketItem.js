import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
// Resources
import {getAsset, localAssets} from 'resources/assets/assets';
import {Texts} from 'resources/styles/Texts';
import Color from 'resources/values/Color';
import {Forms, Style} from 'resources/styles';


const DigitalTicketItem = (props) => {

  const state = {
    assets: getAsset(),
  };

  const { createdAt, name, price, statusLabel, ticketId, onPress, isTicket } = props;

  return (
    <TouchableOpacity
      style={styles.container}
      onPress={onPress}
    >
      <View style={styles.containerImageTicket}>
        <Image
          source={ isTicket ? localAssets.icShoppingCart : localAssets.icShoppingOnline }
          style={styles.imageTicket}
          resizeMode={'contain'}
        />
      </View>
      <View style={styles.containerData}>
        <Text numberOfLines={1} style={[styles.textTitle, Texts.textColorPrimary]}>{ ticketId }</Text>
        <Text style={Texts.textColorGray}>{ createdAt }</Text>
      </View>
      <View style={styles.containerState}>
        <Text style={[Texts.textColorBlack]}>{ price }</Text>
        <Text numberOfLines={1} style={[styles.textState, Texts.textColorBlack]}>{ statusLabel }</Text>
      </View>
      <View style={styles.containerArrow}>
        <Image
          style={styles.image}
          source={state.assets['arrow-right']}
          resizeMode={ 'contain' }
        />
      </View>
    </TouchableOpacity>
  )
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: Color.lightGrey
  },
  containerData: {
    flex: 0.55,
    padding: Style.PADDING_LESS6,
    paddingLeft: Style.PADDING,
    //paddingRight: Style.PADDING,
  },
  containerImageTicket:{
    marginLeft: Style.PADDING,
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  containerState: {
    flex: 0.35,
    alignItems: 'flex-end',
    padding: Style.PADDING_LESS6,
    paddingLeft: 0,
  },
  containerArrow: {
    flex: 0.1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  textTitle: {
    paddingBottom: 5
  },
  textState: {
    paddingBottom: 5
  },
  image: {
    width: 10,
    height: 10,
    tintColor: Color.black
  },
  imageTicket: {
    tintColor: Color.primary,
    width: 35,
    height: 35,
  }
});

export default DigitalTicketItem;
