import React, { Component } from 'react';
import {
  Image, Platform,
  SafeAreaView,
  StyleSheet,
  View
} from 'react-native';

// Components
import {FloatingCloseButton} from '../../components';

// Resources
import {localAssets} from '@assets/assets';
import {Style} from '../../resources/styles';
import Color from '../../resources/values/Color';
import {setHomeDataState} from '../home/HomeActions';
import {connect} from 'react-redux';


class NavBarLogo extends Component {

  render() {
    const { blackFridayStore, sopladeraPostcode, postalCode } = this.props

    let imageBanner  = localAssets.imgLogo
    let stylesBanner = styles.imageLogo

    if (sopladeraPostcode === postalCode){
      imageBanner  = localAssets.imgLogoSopladera
      stylesBanner = styles.imageLogoSopladera
    }
    if (blackFridayStore){
      imageBanner  = localAssets.imgLogoBlackFriday
      stylesBanner = styles.imageLogoSopladera
    }

    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          <View style={styles.containerImage}>
            <Image
              style={stylesBanner}
              source={imageBanner}
              resizeMode={ 'contain' }
            />
          </View>
          {this.renderCloseButton()}
        </View>
      </SafeAreaView>
    );
  }

  renderCloseButton() {
    const {blackFridayStore}= this.props;
    return (
      <View style={styles.containerClose}>
        <FloatingCloseButton
          containerStyle={{position: 'relative'}}
          imageStyle={{tintColor: blackFridayStore ? Color.orangeBlackFriday : Color.second }}
        />
      </View>
    );
  }
}

const height   = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    height: height,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderColor: Color.lightGrey,

  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerImage: {
    flex: 0.85,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
    paddingLeft: Style.PADDING,
    paddingRight: Style.PADDING,
  },
  containerSafeArea: {
    backgroundColor: Color.white,
  },
  imageLogo: {
    flex: 1,
    width: Style.DEVICE_HEIGHT/4,
    height: '100%',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  imageLogoSopladera: {
    flex: 1,
    width: Style.DEVICE_HEIGHT/ 7,
    height: '100%',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  imageClose: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.black,
  }
});

const mapStateToProps = ({ AppReducer, UserReducer }) => {
  const { blackFridayStore, sopladeraPostcode } = AppReducer;
  const { postalCode } = UserReducer;
  return { blackFridayStore, sopladeraPostcode, postalCode };
};


export default connect(mapStateToProps, null)(NavBarLogo);
