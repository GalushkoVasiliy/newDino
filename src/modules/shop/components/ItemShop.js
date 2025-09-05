import React  from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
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


const itemShop = (props) => {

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
    <View style={styles.container}>

      <View style={styles.containerInfo}>

        <View style={styles.containerInformation}>
          <View style={styles.containerTitle}>
            <Text style={[Texts.title, {color: Color.primary}]}>{name}</Text>
          </View>

          {addressComplete ?
            <ImageAndDescription
              image={locationPin}
              imageSize={iconSize}
              description={addressComplete}
            />
            :
            <View/>
          }

          {hours ?
            <ImageAndDescription
              image={clock}
              imageSize={iconSize}
              description={hours}
            />
            :
            <View/>
          }

          {telephone ?
            <ImageAndDescription
              image={phone}
              imageSize={iconSize}
              description={telephone}
            />
            :
            <View/>
          }
        </View>
      </View>

      {latitude !== null && longitude !== null ?

        <View style={styles.containerMaps}>
          <MapView
            initialRegion={region}
            region={region}
            style={styles.map}
            toolbarEnabled={false}
            showsMyLocationButton={false}
          >
            {renderMarket(shop)}
          </MapView>
        </View>
        :
        <View/>
      }

      {!changeShop &&
      <TouchableOpacity onPress={onPress} style={styles.containerTextLink}>
        <Text style={[ Texts.textNormal, styles.textLink ]}>{strings('shop.seeMoreInformation')} </Text>
      </TouchableOpacity>}

      {changeShop &&
        <TouchableOpacity onPress={onPressSelectShop} style={styles.containerTextLink}>
        <Text style={[ Texts.textNormal, styles.textLink ]}>{strings('shop.selectShop')} </Text>
      </TouchableOpacity>}

      <View style={styles.line}/>
    </View>
  )
};

const renderMarket = (marker) => {
  if (marker.latitude && marker.longitude){
    return(
      <Marker
        onPress={() => null}
        image={localAssets.icMarker}
        coordinate={{
          latitude: parseFloat(marker.latitude),
          longitude: parseFloat(marker.longitude),
        }}
      >
      </Marker>
    )
  }
  return <View/>
};

const styles = StyleSheet.create({
  container: {
    flex:1,
    margin: Style.PADDING,
    marginTop: 0,
  },
  containerInfo: {
    flex: 1,
    flexDirection: 'row',
  },
  containerImage: {
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING,
    alignItems:'center',
    justifyContent:'center',
    borderRadius: 10
  },
  containerMaps: {
    height: 250,
    width: '100%',
    alignItems: 'center',
    backgroundColor: Color.white
  },
  containerTextLink: {
    paddingTop: Style.PADDING_LESS4,
    paddingBottom: Style.PADDING,
    alignItems:'flex-end'
  },
  containerInformation: {
    flex: 1,
    height: '100%',
  },
  image:{
    borderRadius: 10,
    height: 250,
    width: '100%',
  },
  line: {
    borderWidth: 0.5,
    borderColor: Color.grayLineSoft,
  },
  textLink: {
    color: Color.primary,
    textDecorationLine: 'underline'
  },
  map: {
    position: 'absolute',
    top: Style.PADDING,
    left: 0,
    right: 0,
    bottom: Style.PADDING,
    borderRadius: 5,
    backgroundColor: Color.white
  },
});

export default React.memo(itemShop);
