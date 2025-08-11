import React from 'react';
import {
  Image,
  Platform,
  StyleSheet,
  Switch,
  Text,
  View,
  TouchableOpacity,
} from 'react-native';

// Components

// Resources
import { Style, Texts } from '../../../../resources/styles';
import Color from '../../../../resources/values/Color';
import { getAsset, localAssets } from '../../../../resources/assets/assets';
import { Loading } from '../../../../components';
import { strings } from '../../../../resources/locales/i18n';

const CouponCard = ({ couponNumber }) => {
  const displayCardNumber = () => {
    const numberArr = [];
    for (let index = 0; index < 13; index++) {
      // if (numberArr.length !== 0 && numberArr.length % 4 === 0) {
      //   numberArr.push('   ' + (cardNumber[index] ? cardNumber[index] : 'X'));
      // }
      if (couponNumber[index]) {
        numberArr.push(couponNumber[index]);
      } else {
        numberArr.push('X');
      }
    }
    return numberArr;
  };

  return (
    <View style={styles.containerItem}>
      <View style={{ height: 100 }}></View>

      <View
        style={{
          paddingLeft: Style.PADDING_LESS5,
          paddingRight: Style.PADDING_LESS5,
        }}>
        <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <View style={styles.containerLine} />
        </View>

        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
          <View style={{ flex: 1, alignItems: 'flex-start' }}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {strings('coupon.code')}
            </Text>
          </View>

          <View
            style={{
              alignItems: 'flex-end',
              borderWidth: 1,
              borderRadius: 5,
              borderColor: Color.gray,
              padding: Style.PADDING_LESS5,
              width: '75%',
              minHeight: 40,
            }}>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {couponNumber}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  containerItem: {
    flex: 1,
    marginTop: Style.PADDING,
    marginBottom: Style.PADDING_LESS5,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Color.gray,
    paddingBottom: Style.PADDING_LESS5,
  },

  containerLine: {
    height: 1,
    width: '100%',
    backgroundColor: Color.gray,
    marginTop: Style.PADDING_LESS8,
    marginBottom: Style.PADDING_LESS8,
  },

  image: {
    width: '100%',
    height: '100%',
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
});

export { CouponCard };
