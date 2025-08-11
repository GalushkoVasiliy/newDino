import React  from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';
import { Buttons, Style, Texts} from '../../../resources/styles';
import TitleAndDescription from './TitleAndDescription';
import { Button } from 'react-native-elements';
import {strings} from '../../../resources/locales/i18n';
import Color from '../../../resources/values/Color';

const CustomCalloutCheckout = (props) => {
  const {
    title,
    shopSelect,
    onPressShowDetails,
  } = props;

  const { address, name, store_type } = shopSelect;

  return(
    <View style={styles.container}>
      <View style={styles.containerInformation}>
        <View style={styles.containerTitle}>
          <Text style={[Texts.title, {color: Color.primary}]}>{name}</Text>
        </View>

        <TitleAndDescription
          title={strings('shop.teach')}
          description={store_type}
        />

        <TitleAndDescription
          title={strings('shop.address')}
          description={address}
        />

        <View style={styles.containerButton}>
          <Button
            title={title}
            textStyle={ [Buttons.buttonText, Texts.textColorPrimary] }
            buttonStyle={ Buttons.buttonWhitePrimaryBorder }
            color={Color.black}
            onPress={() => onPressShowDetails()}
            containerViewStyle={styles.containerButtonLeft}
          />
        </View>
      </View>
    </View>
  )
};
const buttonHeight = 50;

const styles = StyleSheet.create({
  buttonHeight:{
    height: buttonHeight,
  },
  buttonText: {
    fontSize: Style.FONT_SIZE_SMALLER,
    color: Color.white
  },
  container: {
    width: 300,
    padding: Style.PADDING_LESS2,
    flexDirection: 'row',
  },
  containerButton:{
    flexDirection: 'row',
  },
  containerButtonLeft: {
    width: '100%',
    marginLeft: 0,
    marginRight: 0,
  },
  containerInformation: {
    flex: 1,
  },
});

export default CustomCalloutCheckout;