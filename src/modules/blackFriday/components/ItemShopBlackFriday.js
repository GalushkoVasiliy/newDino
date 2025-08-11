import React  from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

// Components
import ImageAndDescription from '../../shop/components/ImageAndDescription';

// Resources
import {strings} from '../../../resources/locales/i18n';
import {Buttons, Style, Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import {Button} from 'react-native-elements';


const ItemShopBlackFriday = (props) => {

  const { shop, onPress, iconSize, clock, locationPin, phone, home, onSubmit } = props;
  const {
    address,
    city,
    hours,
    name,
    telephone,
    postcode,
  } = shop;

  const addressComplete = `${address}, ${postcode}, ${city}`;

  return(
    <View style={styles.container}>

      <View style={styles.containerInfo}>

        <View style={styles.containerInformation}>
          <View style={styles.containerTitle}>
            <Text style={[Texts.title, {color: Color.primary, fontWeight: '600'}]}>{name}</Text>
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

      <View style={{ flexDirection: 'row', alignItems:'center', justifyContent:'center' }}>
        <TouchableOpacity onPress={onPress} style={styles.containerTextLink}>
          <Text style={[ Texts.textNormal, styles.textLink ]}>{strings('shop.seeMoreInformation')} </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.containerSelect}
          onPress={onSubmit}
        >
          <Text style={[Texts.textNormal, {color: Color.black}]}>{strings("button.select")}</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.line}/>
    </View>
  )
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
    flex:1,
    paddingTop: Style.PADDING_LESS4,
    paddingBottom: Style.PADDING,
    alignItems:'flex-start'
  },
  containerInformation: {
    flex: 1,
    height: '100%',
  },
  containerSelect: {
    flex:1,
    padding: Style.PADDING_LESS8,
    borderRadius: 5,
    borderColor: Color.orangeBlackFriday,
    backgroundColor: Color.orangeBlackFriday,
    alignItems:'center',
    justifyContent:'center',
    marginBottom: Style.PADDING_LESS5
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

export default ItemShopBlackFriday;
