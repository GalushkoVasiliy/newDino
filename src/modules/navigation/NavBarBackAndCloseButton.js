import React, { Component } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
  View
} from 'react-native';

// Components
import {FloatingCloseButton} from '../../components';

// Resources
import {Style} from '../../resources/styles';
import Color from '../../resources/values/Color';
import {localAssets} from "../../resources/assets/assets";
import Routing from "../../Routing";

const NavBarBackAndCloseButton = ({closeButton = true}) => {
  const renderBackButton = () => {
    return (
    <View style={styles.containerBack}>
      <FloatingCloseButton
        containerStyle={{position: 'relative'}}
        imageStyle={{height: 50, width:50, tintColor: Color.primary}}
        image={ localAssets.icBack}
        onPress={() => Routing.pop()}
      />
    </View>
    )
  }

  const renderCloseButton = () => {
    const {imageStyle} = this.props
    return (
      <View style={styles.containerClose}>
        <FloatingCloseButton
          containerStyle={{position: 'relative'}}
          imageStyle={[imageStyle ? imageStyle : styles.imageClose]}
          onPress={() => {
            Routing.pop()
            Routing.pop()
          }}
        />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.containerSafeArea}>
      <View style={styles.container}>
        {renderBackButton()}
        <View style={styles.containerEmpty}/>

        {closeButton &&renderCloseButton()}
      </View>
    </SafeAreaView>
  );
}

const height   = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;

const styles = StyleSheet.create({
  container: {
    height: height,
    marginHorizontal: Style.PADDING,
    flexDirection: 'row',
  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerBack: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerEmpty: {
    flex: 0.70,
  },
  containerSafeArea: {
    backgroundColor: Color.white
  },
  imageLogo: {
    flex: 1,
    width: Style.DEVICE_WIDTH / 2,
    height: '100%',
    marginTop: Style.PADDING_LESS5,
    marginBottom: Style.PADDING_LESS5,
  },
  imageClose: {
    height: iconSize,
    width: iconSize,
    tintColor: Color.second,
  }
});

export default NavBarBackAndCloseButton;
