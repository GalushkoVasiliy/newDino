import React from 'react';
import {
  Dimensions,
  Image,
  Platform,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

import Routing from "../Routing";
import Color from '../resources/values/Color';

const { width } = Dimensions.get('window');

// Make a component
const Header = (props) => {
  const { title, image, imageBack, imageLogout, backgroundColor, showHeaderImage, showRightButton, showBackButton, showShadow, rightButtonCallback } = props;
  const styleShadow = !showShadow ? [styles.headerStyle, styles.headerStyleWithoutShadow] : styles.headerStyle;
  const headerImage = (showHeaderImage && image) ? image : null;

  return (
    <View style={ styles.container }>
      <View style={ [styleShadow, { backgroundColor: backgroundColor || 'white' }] } >

        {/* Back button */}
        <View style={{ flex: 1 }}>
          { showBackButton ? _renderHeaderBackButton(imageBack) : null }
        </View>

        {/* Logo or title */}
        <View style={{ flex: 3 }}>
          { (showHeaderImage) ? _renderHeaderImage(headerImage) : null }
          { (title) ? _renderHeaderTitle(title) : null }
        </View>

        {/* Right button */}
        <View style={{ flex: 1 }}>
          { showRightButton ? _renderHeaderRightButton(imageLogout, rightButtonCallback) : null  }
        </View>

      </View>

      {/* SubTitle */}
      {/*<View style={{ flex: 1 }}>*/}
        {/*{ (subTitle) ? _renderHeaderSubTitle(subTitle) : null }*/}
      {/*</View>*/}
    </View>
  );
};

const _renderHeaderBackButton = (imageBack) => {
  return (
    <TouchableOpacity
      style={ styles.containerBackButton }
      onPress={ () => Routing.pop() }
    >
      <Image
        style={ styles.headerIcon }
        source={ imageBack }
        resizeMode={ 'contain' }
      />
    </TouchableOpacity>
  );
};

const _renderHeaderImage = (headerImage) => {
  return (
    <Image
      source={ headerImage }
      style={ styles.headerImage }
    />
  );
};

const _renderHeaderRightButton = (imageLogout, rightButtonCallback) => {
  return (
    <TouchableOpacity
      style={ styles.containerRightButton }
      onPress={ rightButtonCallback }
    >
      <Image
        style={ styles.headerIcon }
        source={ imageLogout }
        resizeMode={ 'contain' }
      />
    </TouchableOpacity>
  );
};

const _renderHeaderTitle = (title) => {
  return (
    <Text style={ styles.textStyle } >{ title.toUpperCase() }</Text>
  );
};

// const _renderHeaderSubTitle = (subTitle) => {
//   return (
//     <View>
//       {
//         (subTitle)
//           ? <Text style={styles.textSubTitleStyle}>{ subTitle.toUpperCase() }</Text>
//           : null
//       }
//     </View>
//   );
// };

const styles = {
  container: {
    height: 60,
    paddingTop: 10,
    flexDirection: 'column',
    justifyContent: 'center'
  },
  containerBackButton: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'flex-start',
  },
  containerRightButton: {
    flex: 1,
    justifyContent: 'center',
    alignSelf: 'flex-end',
  },
  headerIcon: {
    flex: 1,
    width: 60,
    height: '100%',
    tintColor: Color.primary
  },
  headerImage: {
    flex: 2,
    width: width / 2,
    height: '100%',
    alignSelf: 'center',
    resizeMode: 'contain',
    backgroundColor: 'white',
  },
  headerStyle: {
    flex: 1,
    // height: 70,
    // ...Platform.select({
    //   ios: {
    //     top: 0,
    //     height: 64,
    //   },
    //   android: {
    //     top: 0,
    //     height: 54,
    //   }
    // }),
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    // paddingTop: 15,
    shadowColor: 'black',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    elevation: 4,
    position: 'relative'
  },
  headerStyleWithoutShadow: {
    shadowColor: 'white',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0,
    elevation: 0,
  },
  navigationContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  textStyle: {
    fontSize: 25,
    color: 'black',
    fontWeight: 'bold',
    alignSelf: 'center',
  },
};

export { Header };
