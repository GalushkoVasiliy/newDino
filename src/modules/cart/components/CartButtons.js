import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';
import { strings } from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';

const CartButtons = props => {
  const { onPressAddToList, onPressEmptyCart } = props;

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.buttons} onPress={onPressAddToList}>
        <Image
          style={styles.image}
          source={{
            uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
          }}
        />
        <Text>{strings('button.addToList')}</Text>
      </TouchableOpacity>

      <View style={styles.containerSpace} />

      <TouchableOpacity style={styles.buttons} onPress={onPressEmptyCart}>
        <Image
          style={styles.image}
          source={{
            uri: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADMAAAAzCAYAAAA6oTAqAAAAEXRFWHRTb2Z0d2FyZQBwbmdjcnVzaEB1SfMAAABQSURBVGje7dSxCQBACARB+2/ab8BEeQNhFi6WSYzYLYudDQYGBgYGBgYGBgYGBgYGBgZmcvDqYGBgmhivGQYGBgYGBgYGBgYGBgYGBgbmQw+P/eMrC5UTVAAAAABJRU5ErkJggg==',
          }}
        />
        <Text>{strings('button.emptyBasket')}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  buttons: {
    flexDirection: 'row',
    width: '50%',
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Color.lightGrey,
  },
  container: {
    flexDirection: 'row',
    borderBottomColor: Color.darkGrey,
    borderBottomWidth: 1,
  },
  containerSpace: {
    margin: 2,
  },
  image: {
    width: 30,
    height: 30,
    marginRight: 15,
  },
});

export default CartButtons;
