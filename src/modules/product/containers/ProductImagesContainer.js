import React, { Component } from 'react';
import {FlatList, Image, StyleSheet, TouchableOpacity, View} from 'react-native';
import {connect} from 'react-redux';
// import {IndicatorViewPager, PagerDotIndicator} from 'rn-viewpager';

// Actions
import {getProductImages, getProductMainImage} from 'modules/product/ProductActions';

// Components
import {AsyncImage} from 'components';

// Resources
import {localAssets} from 'resources/assets/assets';
import { Style } from 'resources/styles';
import Color from 'resources/values/Color';
import Routing from 'Routing';


class ProductImagesContainer extends Component {

  state = {
    mainImage: ' ',
    images: [],
    index: 0
  };

  componentDidMount() {
    this._getImages();
  }

  componentDidUpdate(prevProps) {
    if (prevProps.data !== this.props.data) {
      console.log("Update images!!");
      this._getImages();
    }
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderImages()}
        {/*{this.renderProductImagesViewPager()}*/}
      </View>
    );
  }

  renderImages = () => {
    const { data } = this.props;
    const images   = getProductImages(data);

    // No images
    // if (!data || !images || images.length === 0) {
    //   return this.renderProductDefaultImage();
    // }

    return (
      <View style={styles.containerImages}>
        {this.renderProductImage(images)}
        {this.renderProductImagesThumbnail(images)}
      </View>
    );
  };

  renderProductImage = (images) => {
    const image = this.state.mainImage;
    return (
      <View style={ [styles.containerImage, {flex: images && images > 1 ? 0.7 : 1}] }>
        <TouchableOpacity
          onPress={() => this._onPressImage(image)}
        >
          {/*<Image*/}
          {/*style={styles.image}*/}
          {/*source={{uri: this.state.mainImage}}*/}
          {/*resizeMode={'contain'}*/}
          {/*/>*/}
          <AsyncImage
            style={styles.image}
            source={{uri: image}}
            placeholderImage={localAssets.imgPlaceholder}
            placeholderColor={Color.white}
            resizeMode={'contain'}
          />
        </TouchableOpacity>
      </View>
    );
  };

  renderProductImagesThumbnail = (images) => {
    if (!images || images.length < 2) {
      return null;
    }

    return (
      <View style={styles.containerFlatList}>
        <FlatList
          data={images}
          numColumns={4}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
          keyExtractor={ (item, index) => index.toString() }
          renderItem={({ item, index }) => this._renderItem(item, index)}
          // ListEmptyComponent={!isLoading && this._emptyList}
        />
      </View>
    )
  };

  // renderProductDefaultImage = () => {
  //   return (
  //     <Image
  //       style={styles.imageNone}
  //       source={localAssets.imgPlaceholder}
  //       resizeMode={'contain'}
  //     />
  //   );
  // };

  // renderProductImagesViewPager = () => {
  //   const { data, imagesBaseHost } = this.props;
  //   const { products } = this.props.imagesPaths;
  //   const images       = getProductImages(data);
  //   const totalPages   = images.length > 0 ? images.length : 0;
  //
  //   // No images
  //   if (!data || !images || images.length === 0) {
  //     return this.renderProductDefaultImage();
  //   }
  //
  //   return (
  //     <IndicatorViewPager
  //       style={styles.containerViewPager}
  //       indicator={this._renderDotIndicator(totalPages)}
  //     >
  //       {
  //         images.map((item, index) => (
  //           <View
  //             style={{flex: 1}}
  //             key={index.toString()}
  //           >
  //             <TouchableOpacity
  //               onPress={() => this._onPressImage(`${imagesBaseHost}${products}${item}`, index)}
  //             >
  //               <AsyncImage
  //                 style={styles.image}
  //                 source={{uri: `${imagesBaseHost}${products}${item}`}}
  //                 placeholderImage={localAssets.imgPlaceholder}
  //                 placeholderColor={Color.white}
  //                 resizeMode={'contain'}
  //               />
  //             </TouchableOpacity>
  //           </View>
  //         ))
  //       }
  //     </IndicatorViewPager>
  //   );
  // };

  /** PRIVATE METHODS **/
  _getImages = async() => {
    const { data, imagesBaseHost, imagesPaths } = this.props;
    const { products } = imagesPaths;
    const images       = getProductImages(data);
    const firstImage   = images && images.length > 0 ? images[0] : getProductMainImage(data);

    await this.setState({
      mainImage: `${imagesBaseHost}${products}${firstImage}`,
      images: images
    })
  };

  _onPressImage = (image) => {
    Routing.route(Routing.productGallery, { image });
  };

  // _renderDotIndicator = (pages) => {
  //   return (
  //     <PagerDotIndicator
  //       // dotStyle={}
  //       // selectedDotStyle={}
  //       pageCount={pages}
  //     />
  //   );
  // };

  _renderItem = (item, index) => {
    const { imagesBaseHost, imagesPaths } = this.props;
    const { products } = imagesPaths;
    const borderStyle  = {
      borderWidth: this.state.index === index ? borderWidth : 0,
      borderColor: this.state.index === index ? Color.second : Color.white
    };

    return (
      <TouchableOpacity
        style={ [styles.containerItem, borderStyle] }
        onPress={() => {
          this.setState({
            mainImage: `${imagesBaseHost}${products}${item}`,
            index: index
          })
        }}
        // onPress={() => this._onPressImage(`${imagesBaseHost}${products}${item}`, index)}
      >
        <AsyncImage
          style={styles.image}
          source={{uri: `${imagesBaseHost}${products}${item}`}}
          placeholderImage={localAssets.imgPlaceholder}
          placeholderColor={Color.white}
          resizeMode={'contain'}
        />
      </TouchableOpacity>
    );
  };
}

const borderWidth = 1;
const height      = Style.DEVICE_HEIGHT / 2;
const itemSize    = (height * 0.3) - (Style.PADDING * 2) + Style.PADDING_LESS2;
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerFlatList: {
    flex: 0.3,
  },
  containerImage: {
    flex: 0.7,
    height: '100%',
    width: '100%',
    padding: Style.PADDING,
    paddingTop: 0,
  },
  containerImages: {
    flex: 1,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerItem: {
    width: itemSize,
    height: itemSize,
    padding: Style.PADDING_LESS4
  },
  containerViewPager: {
    flex: 1,
    width: '100%',
    height: height,
  },
  imageNone: {
    width: '100%',
    height: height,
    backgroundColor: Color.white
  },
  image: {
    width: '100%',
    height: '100%',
    backgroundColor: Color.white,
  },
});

const mapStateToProps = ({ AppReducer, ProductReducer }) => {
  const { imagesBaseHost, imagesPaths } = AppReducer;
  const { data, isLoading } = ProductReducer;
  return {
    imagesBaseHost, imagesPaths,
    data, isLoading
  };
};

export default connect(mapStateToProps, null)(ProductImagesContainer);
