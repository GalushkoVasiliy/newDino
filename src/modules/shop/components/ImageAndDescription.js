import React  from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image
} from 'react-native';
import {Style, Texts} from '../../../resources/styles';
import Color from '../../../resources/values/Color';

const ImageAndDescription = (props) => {
  const {
    description,
    image,
    imageSize
  } = props;

  return(
    <View style={styles.containerDetails}>
      <Image
        source={image}
        style={{ height: imageSize, width: imageSize, tintColor: Color.gray }}
        resizeMode={'contain'}
      />
      <Text style={[Texts.textNormal, styles.textDescription]}>{description}</Text>
    </View>
  )
};


const styles = StyleSheet.create({
  containerDetails: {
    width: '100%',
    flexDirection: 'row',
    paddingTop: Style.PADDING_LESS4,
    paddingBottom: Style.PADDING_LESS4,
    alignItems: 'center',
  },
  textHeader:{
    fontWeight: '800'
  },
  textDescription:{
    paddingLeft: Style.PADDING_LESS4 ,
    color: Color.secondText
  },
});

export default ImageAndDescription;