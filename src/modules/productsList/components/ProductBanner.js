import React from 'react';
import {StyleSheet, View, TouchableOpacity} from 'react-native';

//Resources
import {Style} from '../../../resources/styles';
import {AsyncImage} from '../../../components';
import {BannerType} from '../../home/HomeManager';

const ProductBanner = (props) => {
  const { image, onPres, type, value } = props;


  if (!image){
    return <View/>
  }

  if(type === BannerType.BANNER && !value) {
    return (
      <View style={styles.containerImage}>
        <AsyncImage
          resizeMode={'contain'}
          style={styles.image}
          source={{uri: image}}
        />
      </View>
    );
  }

  return (
    <TouchableOpacity style={styles.containerImage} onPress={()=> onPres()}>
      <AsyncImage
        resizeMode={'contain'}
        style={styles.image}
        source={{uri: image}}
      />
    </TouchableOpacity>
  );
};

const height = Style.DEVICE_HEIGHT;

const styles = StyleSheet.create({
  containerImage: {
    margin: Style.PADDING_LESS3,
    marginTop: 0,
  },
  image: {
    height: height / 5,
    width: '100%',
    // borderBottomWidth: 1,
    //borderColor:'transparent',
    //borderRadius: 5,
  }
});

export default ProductBanner;
