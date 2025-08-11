import React, { Component } from 'react'
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import Gallery from 'react-native-image-gallery';

// Components
import {FloatingCloseButton} from '../../../components';

// Resources
import {localAssets} from '@assets/assets';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';

class RatingGalleryContainer extends Component {

  render() {
    const { image } = this.props;
    return (
      <View style={styles.container} scrollEnabled={false} >
        <Gallery
          style={styles.galleryContainer}
          images={[
            { source: { uri: `${image}` }}
          ]}
          errorComponent={() => this.renderDefaultImage()}
        />
      </View>
    );
  }

  renderDefaultImage = () => {
    return (
      <Image
        style={styles.imageNone}
        source={localAssets.imgPlaceholder}
        resizeMode={'contain'}
      />
    );
  };

  /** PRIVATE METHODS **/
  _close = () => {
    Routing.pop();
  }
}

const iconSize = 30;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 10,
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: 'black'
  },
  galleryContainer: {
    flex: 1,
  },
  imageNone: {
    width: '100%',
    height: '100%',
    backgroundColor: Color.white
  },
});

export default RatingGalleryContainer;
