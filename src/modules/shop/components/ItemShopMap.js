import React  from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image
} from 'react-native';

// Components
import {AsyncImage} from '../../../components';
import ImageAndDescription from './ImageAndDescription';

// Resources
import {strings} from '../../../resources/locales/i18n';
import {Style, Texts} from '../../../resources/styles';
import {localAssets} from '@assets/assets';
import Color from '../../../resources/values/Color';
import MapView, {Callout, Marker} from "react-native-maps";
import CustomCalloutShop from './CustomCalloutShop';


const itemShopMap = (props) => {

  const { shop, onPress, iconSize, clock, locationPin, phone, home, changeShop, onPressSelectShop } = props;
  const {
    address,
    city,
    hours,
    name,
    telephone,
    postcode,
    latitude,
    longitude,
  } = shop;

  const region = {
    latitude: parseFloat(latitude),
    longitude: parseFloat(longitude),
    latitudeDelta: 0.02,
    longitudeDelta: 0.02,
  };

  const addressComplete = `${address}, ${postcode}, ${city}`;

  return(
    <TouchableOpacity style={styles.container} onPress={ () => onPressSelectShop() } >

      <View style={styles.containerImage}>
      <Image style={styles.icon}
             source={locationPin} resizeMode={'contain'}
      />
      </View>

      <View style={styles.containerTitle}>
        <Text style={[Texts.title, {color: Color.greenTextShopPrimary, marginBottom: 0}]}>{name}</Text>
        <Text style={[Texts.textNormal, {fontWeight: '600',color: Color.white}]} numberOfLines={3} >{addressComplete}</Text>
      </View>

    </TouchableOpacity>
  )
};


const styles = StyleSheet.create({
  container: {
    flex:1,
    margin: Style.PADDING,
    marginBottom: 0,
    marginTop: Style.PADDING_LESS5,
    backgroundColor: Color.third,
    padding: Style.PADDING_LESS2,
    borderRadius: 10,
    flexDirection: 'row'
  },
  containerImage: {
    flex: 0.2,
    alignItems:'center',
    justifyContent:'center',
  },
  containerTitle: {
    flex: 0.8,
  },
  icon: {
    width: 40,
    height: 40,
    tintColor: Color.greenTextShopPrimary
  }
});

export default itemShopMap;
