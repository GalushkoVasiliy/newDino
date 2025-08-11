import React from 'react'
import {
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';

// Components
import { AsyncImage } from 'components'

// Resources
import { Style } from '../../../../resources/styles';
import Routing from '../../../../Routing';
import Router from '../../../../Router';

const ImageCard = ({ cardType, imageUrl, index, style = {}, onPress }) => {
  const uriImage = `{{uri: ${imageUrl}}}`
  return (
    <TouchableOpacity
      key={index}
      style={{ ...styles.containerItem, ...style }}
      onPress={() => onPress ? onPress(cardType) : console.log('not a function in props')}
    >
      <AsyncImage
        source={{
          uri: imageUrl,
        }}
        resizeMode={'stretch'}
        style={styles.image}
      />
    </TouchableOpacity>
  )
};

const heightBanner = Platform.OS === 'ios' ? Style.DEVICE_HEIGHT / 3.2 : Style.DEVICE_HEIGHT / 3.4;

const styles = StyleSheet.create({
  containerItem: {
    flex: 1,
  },
  image: {
    width: '100%',
    height: '100%',
    borderRadius: 10
  },
})
export { ImageCard }