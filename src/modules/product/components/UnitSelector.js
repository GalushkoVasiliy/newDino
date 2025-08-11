import React  from 'react';
import {
  Image,

  StyleSheet,
  Text, TextInput,
  TouchableOpacity,
  View
} from 'react-native';
// Resources
import { Forms, InputSize, Style, Texts } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import { strings } from '../../../resources/locales/i18n';
import { ItemType } from '../managers/AttributeTypes';
import Routing from '../../../Routing';


const UnitSelector = (props) => {
  const { assets, containerStyle, decrease, increase, value, valueDefault, update, onPressRemove, itemType, productCart, isCart } = props;
  const currentScene = isCart ? Routing.cart : Routing.productDetail;

  return (
    <View style={ [Forms.inputControl, Forms.width12, styles.container, containerStyle] }>

      <View style={{ flex: 0.65 }}>
        <View style={styles.containerValue}>
          <Text style={styles.textValue}>
            {value === "1" ?
              strings('label.unit.one')
              :
              strings('label.unit.other', {qty: value})}
          </Text>
        </View>
      </View>

      <View style={{
        flex: 0.60, flexDirection: 'row', alignItems: 'center', padding:Style.PADDING_LESS3
      }}>

        {currentScene !== Routing.cart && productCart ?
          <TouchableOpacity
            style={styles.containerProductQuantityControlButton}
            onPress={() => onPressRemove()}
          >
            <Image
              style={styles.imageButton}
              source={assets.trash}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          :
          <View/>
        }

        {currentScene === Routing.cart ||
        (currentScene !== Routing.cart  && !productCart) ||
        (currentScene !== Routing.cart /* && value !== valueDefault*/) ?
          <TouchableOpacity
            style={styles.containerProductQuantityControlButton}
            onPress={decrease}
          >
            <Text style={styles.textControl}>{'-'}</Text>
          </TouchableOpacity>
          :
          <View/>
        }

        <View style={styles.containerProductQuantityControlButton}>
          <TextInput
            defaultValue={String(value)}
            style={[Texts.textNormal, styles.inputText]}
            keyboardType={'numeric'}
            maxLength={2}
            onChangeText={ (newValue) => update(newValue) }
          />
        </View>


        <TouchableOpacity
          style={styles.containerProductQuantityControlButton}
          onPress={increase}
        >
          <Text style={styles.textControl}>{'+'}</Text>
        </TouchableOpacity>

      </View>


    </View>
  );
};

const fontSize = InputSize.INPUT_50 / 2;
const icon   = 20;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    //marginTop: 0
  },
  containerControlLeft: {
    flex: 0.15,
    height: '100%',
    justifyContent: 'center',
  },
  containerControlRight: {
    flex: 0.15,
    height: '100%',
    justifyContent: 'center',
  },
  containerProductQuantityControlButton: {
    flex: 0.4,
    height: '100%',
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: Color.lightGrey,
    borderRadius: 8,
    backgroundColor: Color.white,
    marginLeft: Style.PADDING_LESS2,
    marginRight: Style.PADDING_LESS2,
    paddingTop: 0,
    paddingBottom: 0,
  },
  containerValue: {
    flex: 1,
    height: '100%',
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  imageButton: {
    width: '100%',
    height: icon,
    tintColor: Color.primary,
  },
  inputText: {
    color: Color.primary,
    width:'100%',
    height: '100%',
    margin:0,
    padding:0,
    textAlign: 'center',
    justifyContent: 'center'
  },
  textControl: {
    fontSize: fontSize,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: 'normal',
  },
  textValue: {
    fontSize: Style.FONT_SIZE_TITLE,
    color: Color.primary,
    textAlign: 'center',
    fontWeight: 'normal',
    padding: Style.PADDING_LESS5,
    marginTop: Style.PADDING_LESS3,
    height: '100%',
  }
});

export default UnitSelector;
