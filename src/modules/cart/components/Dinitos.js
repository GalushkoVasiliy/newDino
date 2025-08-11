import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { strings } from '../../../resources/locales/i18n';
import { Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { IconInfoWrapper } from './IconInfoWrapper';
import { InfoWrapper } from './InfoWrapper';

const Dinitos = props => {
  const {
    blackFridayStore,
    dinitoQty,
    deliveryDinitosEnable,
    deliveryDinitosLimit,
    pickupDinitosEnable,
    pickupDinitosLimit,
    pickupPointDinitosEnable,
    pickupPointDinitosLimit,
    dinitosCms = '',
    onPressDinitosCms = () => {},
  } = props;

  const quantityPickupDinitos = pickupDinitosLimit - dinitoQty;
  const quantityDeliveryDinitos = deliveryDinitosLimit - dinitoQty;
  const quantityPickupPointDinitos = pickupPointDinitosLimit - dinitoQty;

  return (
    <TouchableOpacity
      onPress={() => {
        onPressDinitosCms(dinitosCms, 'title.dinitos');
      }}>
      <InfoWrapper>
        <IconInfoWrapper wrapperStyles={styles.wrapperStyles}>
          <Text style={{ color: Color.primary }}>{'Te faltan'}</Text>
        </IconInfoWrapper>
        <View style={styles.container}>
          {pickupDinitosEnable ? (
            <View style={styles.containerDelivery}>
              {quantityPickupDinitos > 0 ? (
                <Text
                  style={[
                    Texts.productDescription,
                    blackFridayStore
                      ? Texts.textColorBlack
                      : Texts.textColorPrimary,
                  ]}>
                  {`${quantityPickupDinitos} ${strings('title.dinitos')} `}
                  <Text style={[Texts.productDescription]}>
                    {strings('cart.pickupFree')}
                  </Text>
                </Text>
              ) : (
                <View style={styles.containerDelivery}>
                  <Text style={[Texts.productDescription]}>
                    {strings('cart.freeStorePickup')}
                  </Text>
                </View>
              )}
            </View>
          ) : null}

          {deliveryDinitosEnable ? (
            <View style={styles.containerPickup}>
              {quantityDeliveryDinitos > 0 ? (
                <Text
                  style={[
                    Texts.productDescription,
                    blackFridayStore
                      ? Texts.textColorBlack
                      : Texts.textColorPrimary,
                  ]}>
                  {`${quantityDeliveryDinitos} ${strings('title.dinitos')} `}
                  <Text style={[Texts.productDescription]}>
                    {strings('cart.freeShipping')}
                  </Text>
                </Text>
              ) : (
                <View style={styles.containerPickup}>
                  <Text
                    style={[Texts.productDescription, Texts.textColorPrimary]}>
                    {strings('cart.freeHomeDelivery')}
                  </Text>
                </View>
              )}
            </View>
          ) : null}

          {pickupPointDinitosEnable ? (
            <View style={styles.containerPickup}>
              {quantityPickupPointDinitos > 0 ? (
                <Text
                  style={[Texts.productDescription, Texts.textColorPrimary]}>
                  {`${quantityPickupPointDinitos} ${strings('title.dinitos')} `}
                  <Text style={[Texts.productDescription]}>
                    {strings('cart.pickupFree')}
                  </Text>
                </Text>
              ) : (
                <View style={styles.containerPickup}>
                  <Text
                    style={[Texts.productDescription, Texts.textColorPrimary]}>
                    {strings('cart.freePickupPoint')}
                  </Text>
                </View>
              )}
            </View>
          ) : null}
        </View>
      </InfoWrapper>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },

  containerDelivery: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  containerPickup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrapperStyles: {
    marginBottom: Style.PADDING_LESS3,
    alignItems: 'center',
  },
});

export default Dinitos;
