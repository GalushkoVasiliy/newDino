import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity
} from 'react-native';
import { Style, Texts } from '../../../resources/styles/index';
import Color from '../../../resources/values/Color';
import { SimpleLineIcons } from '@react-native-vector-icons/simple-line-icons';

const ElementOptionsCategories = (props) => {
  const {
    onPress,
    title,
    itemIsSelect,
  } = props;

  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      <View style={styles.containerImage}>
        {
          itemIsSelect === true ?
            <SimpleLineIcons name={'arrow-right'} color={Color.primaryText} size={15} />
          :
            <View style={styles.containerClear}/>
        }
      </View>
      <View style={styles.containerText}>
        <Text style={[Texts.textNormal, itemIsSelect ? Texts.textColorPrimary : Texts.textNormal ]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const size          = 54;
const iconArrowSize = size / 3;
const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Style.PADDING_LESS8,
    paddingBottom: Style.PADDING_LESS8,
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
    height: 50,
  },
  containerClear: {
    width: iconArrowSize,
    height: iconArrowSize,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerImage: {
    width: '5%',
  },
  containerText: {
    width: '95%',
    justifyContent: 'center',
    paddingLeft: Style.PADDING_LESS8
  },
  image: {
    width: iconArrowSize,
    height: iconArrowSize,
    alignItems: 'center',
    justifyContent: 'center',
    tintColor: Color.primary
  },
});

export default ElementOptionsCategories;
