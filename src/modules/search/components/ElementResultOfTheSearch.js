import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
} from 'react-native';
import { Button } from 'react-native-elements';
import { Buttons, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { strings } from '../../../resources/locales/i18n';

const ElementResultOfTheSearch = (props) => {
  const {
    price,
    routerImage,
    onPressShowDetails,
    onPressAddCart,
    title,
  } = props;

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={onPressShowDetails} style={styles.containerMain}>
        <Image
          source={{ uri: routerImage }}
          style={styles.image}
        />

        <View style={styles.containerText}>
          <View style={styles.containerTitle}>
            <Text numberOfLines={4} style={[Texts.productTitle]} >{title}</Text>
          </View>

          <View style={styles.containerPrice}>
            <Text style={[Texts.productPrice]}>{price}</Text>
          </View>
        </View>
      </TouchableOpacity>
      <View style={styles.containerButtom}>
        <Button
          title={strings('button.add')}
          textStyle={[Buttons.buttonText, Texts.textColorWhite]}
          buttonStyle={[Buttons.buttonBlack, styles.allHeight, styles.buttom ]}
          onPress={onPressAddCart}
          containerViewStyle={Buttons.containerButtonAllWidth}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  allHeight: {
    height: '100%',
  },

  buttom: {
    marginTop: 0
  },

  container: {
    height: 80,
    flexDirection: 'row',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: Color.grayLine,
    paddingTop: 3,
    paddingBottom: 3,
  },

  containerButtom: {
    flex: 0.25,
  },

  containerMain: {
    flex: 0.85,
    flexDirection: 'row'
  },

  containerText: {
    flex: 2,
    flexDirection: 'row',
    padding: 5,
  },

  containerTitle: {
    flex: 3,
  },

  containerPrice: {
    flex: 2,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },

  image: {
   width: '100%',
   height: '100%',
   flex: 1
  },
});

export default ElementResultOfTheSearch;
