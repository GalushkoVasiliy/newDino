import React, { Component } from 'react';
import { Image, SafeAreaView, ScrollView, StyleSheet } from 'react-native';
import Gallery from 'react-native-image-gallery';

// Components
import { FloatingCloseButton } from '../../../components';

// Resources
import { localAssets } from '@assets/assets';
import { Style } from '../../../resources/styles';
import Color from '../../../resources/values/Color';
import Routing from '../../../Routing';

class ImageGalleryContainer extends Component {
  render() {
    const { image } = this.props;
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView style={styles.containerSafeArea} scrollEnabled={false}>
          <Gallery
            style={styles.galleryContainer}
            images={[{ source: { uri: image } }]}
            errorComponent={() => this.renderDefaultImage()}
          />
          <FloatingCloseButton />
        </ScrollView>
      </SafeAreaView>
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
  };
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
  containerSafeArea: {
    flex: 1,
    marginTop: Style.PADDING_TOP_SAFE_AREA,
  },
  closeButton: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: 'black',
  },
  galleryContainer: {
    flex: 1,
  },
  imageNone: {
    width: '100%',
    height: '100%',
    backgroundColor: Color.white,
  },
});

export default ImageGalleryContainer;
