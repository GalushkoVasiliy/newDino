import React from 'react';
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Components
import {CheckBoxItem} from '../../../components';

// Resources
import { strings } from '../../../resources/locales/i18n';
import {Forms, Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';


const ElementsButtons = (props) => {
  const {
    assets,
    delivery,
    pickup,
    pickupPoints,
    buttonSelect,
    onPress,
    textDelivery,
    textPickup,
    textPickupPoints,
    taquillas,
    textTaquillas
  } = props;

  return (
    <View style={styles.containerGrouped}>

      {/* CheckBox Delivery */}
      {textDelivery !== "No disponible"
        ? <TouchableOpacity
            style={[
              Forms.checkBoxContainer,
              styles.containerButton,
              {backgroundColor: buttonSelect === 0 ? Color.grayButton : Color.white}
            ]}
            disabled={delivery.length === 0}
            onPress={() => onPress(0)}
          >
            <View style={styles.containerImage}>
              <Image
                style={[styles.image, {tintColor: buttonSelect === 0 ? Color.white : Color.grayButton}]}
                source={assets.truck}
                resizeMode={'contain'}
              />
            </View>
            <Text style={[
              Texts.textNormal,
              styles.textCheckBox,
              {color: buttonSelect === 0 ? Color.white : Color.gray}
            ]}>
              {textDelivery}
            </Text>
            <View style={styles.containerCheckBox}>
              <CheckBoxItem
                containerStyle={{marginTop: 0}}
                value={buttonSelect === 0}
                disabled={delivery.length === 0}
                onPress={() => onPress(0)}
                checkedIcon={'circle'}
                uncheckedIcon={'circle-o'}
              />
            </View>
          </TouchableOpacity>
        : <View/>
      }

      {/* Middle Line */}
      {textDelivery !== "No disponible" && textPickup !== "No disponible"
        ? <View style={styles.containerLine}>
            <View style={styles.line}/>
            <Text style={styles.lineText}>{strings('checkout.letterO')}</Text>
            <View style={styles.line}/>
          </View>
        : <View/>
      }

      {/* CheckBox StorePickup */}
      {textPickup !== "No disponible"
        ? <TouchableOpacity
            style={[
              Forms.checkBoxContainer,
              styles.containerButton,
              { backgroundColor: buttonSelect === 1 ? Color.grayButton : Color.white }
            ]}
            disabled={pickup.length === 0}
            onPress={ () => onPress(1) }
          >
            <View style={styles.containerImage}>
              <Image
                style={ [styles.image, { tintColor: buttonSelect === 1 ? Color.white : Color.grayButton }] }
                source={assets.store}
                resizeMode={'contain'}
              />
            </View>
            <Text style={[
              Texts.textNormal,
              styles.textCheckBox,
              { color: buttonSelect === 1 ? Color.white : Color.gray }
            ]}>
              {textPickup}
            </Text>
            <View style={styles.containerCheckBox}>
              <CheckBoxItem
                containerStyle={{ marginTop: 0 }}
                value={buttonSelect === 1}
                disabled={pickup.length === 0}
                onPress={() => onPress(1)}
                checkedIcon={'circle'}
                uncheckedIcon={'circle-o'}
              />
            </View>
          </TouchableOpacity>
        : <View/>
      }

      {/* Middle Line */}
      {textPickupPoints !== "No disponible" && ( textPickup !== "No disponible" || textDelivery !== "No disponible")
        ? <View style={styles.containerLine}>
            <View style={styles.line}/>
            <Text style={styles.lineText}>{strings('checkout.letterO')}</Text>
            <View style={styles.line}/>
          </View>
        : <View/>
      }

      {/* CheckBox StorePickupPoints */}
      {textPickupPoints !== "No disponible"
        ? <TouchableOpacity
          style={[
            Forms.checkBoxContainer,
            styles.containerButton,
            { backgroundColor: buttonSelect === 2 ? Color.grayButton : Color.white }
          ]}
          disabled={pickup.length === 0}
          onPress={ () => onPress(2) }
        >
          <View style={styles.containerImage}>
            <Image
              style={ [styles.image, { tintColor: buttonSelect === 2 ? Color.white : Color.grayButton }] }
              source={assets.store}
              resizeMode={'contain'}
            />
          </View>
          <Text style={[
            Texts.textNormal,
            styles.textCheckBox,
            { color: buttonSelect === 2 ? Color.white : Color.gray }
          ]}>
            {textPickupPoints}
          </Text>
          <View style={styles.containerCheckBox}>
            <CheckBoxItem
              containerStyle={{ marginTop: 0 }}
              value={buttonSelect === 2}
              disabled={pickup.length === 0}
              onPress={() => onPress(2)}
              checkedIcon={'circle'}
              uncheckedIcon={'circle-o'}
            />
          </View>
        </TouchableOpacity>
        : <View/>
      }

      {/* Bottom Line soft */}
      {textTaquillas && textTaquillas !== "No disponible"  && ( textPickup !== "No disponible" || textPickup !== "No disponible" || textPickupPoints !== "No disponible")
        ? <View style={styles.containerLine}>
          <View style={styles.line}/>
          <Text style={styles.lineText}>{strings('checkout.letterO')}</Text>
          <View style={styles.line}/>
        </View>
        : <View/>
      }

      {/* CheckBox StorePickupPoints */}
      {textTaquillas && textTaquillas !== "No disponible"
        ? <TouchableOpacity
          style={[
            Forms.checkBoxContainer,
            styles.containerButton,
            { backgroundColor: buttonSelect === 3 ? Color.grayButton : Color.white }
          ]}
          disabled={pickup.length === 0}
          onPress={ () => onPress(3) }
        >
          <View style={styles.containerImage}>
            <Image
              style={ [styles.image, { tintColor: buttonSelect === 3 ? Color.white : Color.grayButton }] }
              source={assets.store}
              resizeMode={'contain'}
            />
          </View>
          <Text style={[
            Texts.textNormal,
            styles.textCheckBox,
            { color: buttonSelect === 3 ? Color.white : Color.gray }
          ]}>
            {textTaquillas}
          </Text>
          <View style={styles.containerCheckBox}>
            <CheckBoxItem
              containerStyle={{ marginTop: 0 }}
              value={buttonSelect === 3}
              disabled={pickup.length === 0}
              onPress={() => onPress(3)}
              checkedIcon={'circle'}
              uncheckedIcon={'circle-o'}
            />
          </View>
        </TouchableOpacity>
        : <View/>
      }

      {/* Bottom Line soft */}
      <View style={styles.containerLine}>
        <View style={styles.lineFull}/>
      </View>

    </View>
  );
};

const height    = 60;
const imageSize = 20;
const styles = StyleSheet.create({
  containerButton: {
    flex: 1,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    borderWidth: 2,
    borderColor: Color.grayButton
  },
  containerCheckBox: {
    flex: 0.2,
    alignItems: 'flex-end',
    marginRight: 0,
  },
  containerGrouped: {
    width: '100%',
    // marginBottom: Style.PADDING
  },
  containerGroupedCheckBox: {
    flexDirection: 'row',
  },
  containerImage: {
    flex: 0.2,
    height: '100%',
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  containerLine: {
    width: '100%',
    flexDirection: 'row',
    marginTop: 10,
  },
  image: {
    width: imageSize,
    height: imageSize,
  },
  line: {
    flex: 0.495,
    borderWidth: 0.5,
    borderColor: Color.grayLine,
    marginTop: 12,
    marginBottom: 12,
  },
  lineFull: {
    flex: 1,
    borderWidth: 0.5,
    borderColor: Color.lightGrey,
    marginTop: 12,
    marginBottom: 12,
  },
  lineText: {
    flex: 0.1,
    textAlign: 'center',
  },
  textCheckBox: {
    flex: 0.6,
    textAlign: 'center',
  },
});

export default ElementsButtons;
