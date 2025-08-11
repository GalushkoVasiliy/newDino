import React  from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';
import {Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const TitleAndDescription = (props) => {
  const {
    title,
    description
  } = props;
  return(
    <View style={styles.containerDetails}>
      <Text style={[Texts.textNormal, styles.textHeader]}>{title}
        <Text style={[Texts.textNormal, styles.textDescription]}>{description}</Text>
      </Text>
    </View>
  )
};

const styles = StyleSheet.create({
  containerDetails: {
    flexDirection: 'row',
    paddingTop: 1,
    paddingBottom: 1,
  },
  textHeader:{
    fontWeight: '800',
    color: Color.secondText
  },
  textDescription:{
    fontWeight: 'normal',
    color: Color.secondText,
  }
});

export default TitleAndDescription;