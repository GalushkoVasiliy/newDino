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

  const { address, name } = shopSelect;

  return(
    <View style={styles.container}>
      <View style={styles.containerInformation}>
        <View style={styles.containerTitle}>
          <Text style={Texts.title}>{name}</Text>
        </View>


        <Text style={[Texts.productTitle, Texts.textColorGray]}>
          {address}
        </Text>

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
    width: "100%",
    padding: Style.PADDING,
    flexDirection: 'row',
  },

  containerButton:{
    flexDirection: 'row',
  },

  containerButtonLeft: {
    flex: 1,
    marginLeft: 0,
    marginRight: 0,
  },

  containerInformation: {
    flex: 1,
  },

});

export default CustomCalloutCheckout;