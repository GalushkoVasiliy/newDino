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

const DetailsMyShop = (props) => {

  const { myShop, baseRouter, onPress, iconSize, clock, locationPin, phone } = props;
  const {
    address,
    city,
    hours,
    name,
    telephone,
    postcode,
    image,
  } = myShop;

  const addressComplete = `${address}, ${postcode}, ${city}`;

  return(
    <View style={styles.container}>

      <Text style={[ Texts.title, {color: Color.second}]}>
        {strings('title.ourShops')}
      </Text>

      <View style={styles.containerImage}>
        <AsyncImage
          source={{ uri: `${baseRouter}${image}`}}
          style={styles.image}
          placeholderColor={Color.white}
          placeholderImage= {localAssets.imgPlaceholder}
          resizeMode={'contain'}
        />
      </View>

      <View style={styles.containerInfo}>

        <View style={styles.containerInformation}>
          <View style={styles.containerTitle}>
            <Text style={[Texts.title, {color: Color.primary}]}>{name}</Text>
          </View>

          <ImageAndDescription
            image={locationPin}
            imageSize={iconSize}
            description={addressComplete}
          />

          <ImageAndDescription
            image={clock}
            imageSize={iconSize}
            description={hours}
          />

          <ImageAndDescription
            image={phone}
            imageSize={iconSize}
            description={telephone}
          />
        </View>
      </View>

      <View style={{alignItems:'flex-end'}}>
        <TouchableOpacity onPress={onPress} style={styles.containerTextLink}>
          <Text style={[ Texts.textNormal, styles.textLink ]}>{strings('shop.seeMoreInformation')} </Text>
        </TouchableOpacity>
      </View>
    </View>
  )
};

const styles = StyleSheet.create({
  container: {
    flex:1,
    margin: Style.PADDING,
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
  containerTextLink : {
    paddingTop: Style.PADDING_LESS4,
    paddingBottom: Style.PADDING_LESS4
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
  textLink: {
    color: Color.primary,
    textDecorationLine: 'underline'
  },
});

export default DetailsMyShop;