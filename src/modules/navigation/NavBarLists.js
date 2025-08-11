import React, { Component } from 'react';
import {
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Components
import {FloatingCloseButton} from '../../components';

// Resources
import {getAsset} from '@assets/assets';
import {strings} from '../../resources/locales/i18n';
import {Buttons, Style, Texts} from '../../resources/styles';
import Color from '../../resources/values/Color';
import Routing from '../../Routing';


class NavBarLists extends Component {

  state = {
    assets: getAsset()
  };

  render() {
    return (
      <SafeAreaView style={styles.containerSafeArea}>
        <View style={styles.container}>
          {this.renderButtonClose()}
          {this.renderButtonBackToLists()}
        </View>
      </SafeAreaView>
    );
  }

  renderButtonClose() {
    return (
      <View style={styles.containerClose}>
        <FloatingCloseButton
          containerStyle={{position: 'relative'}}
        />
      </View>
    )
  }

  renderButtonBackToLists() {
    if (Routing.currentScene() === Routing.listDetail
      || Routing.currentScene() === Routing.listsHD
      || Routing.currentScene() === Routing.listShare)
    {
      return (
        <View style={styles.containerBackToLists}>
          <TouchableOpacity
            style={[Buttons.buttonTransparent, styles.containerButton]}
            onPress={() => this._onPressBackToMyLists()}
          >
            <Image
              style={styles.icon}
              source={this.state.assets['arrow-left']}
              resizeMode={'contain'}
            />
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {strings('button.backToMyLists')}
            </Text>
          </TouchableOpacity>
        </View>
      );
    }

    return <View style={styles.containerEmpty} />
  }

  /** PRIVATE METHODS **/
  _onPressBackToMyLists = () => {
    Routing.route(Routing.lists, { type: 'replace' })
  };
}

const height   = Style.NAV_BAR_HEIGHT;
const iconSize = Style.ICON_SIZE;
const styles = StyleSheet.create({
  container: {
    height: height,
    flexDirection: 'row',
    borderBottomWidth: 0.5,
    borderColor: Color.lightGrey,
  },
  containerBackToLists: {
    flex: 0.85,
    justifyContent: 'center',
    alignItems: 'flex-end',
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5
  },
  containerButton: {
    flex: 0.5,
    height: height,
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  containerClose: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerEmpty: {
    flex: 0.85,
    paddingLeft: Style.PADDING_LESS5,
    paddingRight: Style.PADDING_LESS5
  },
  containerSafeArea: {
    backgroundColor: Color.white
  },
  icon: {
    width: iconSize,
    height: iconSize,
    tintColor: Color.second,
    marginRight: Style.PADDING_LESS4,
  },
});

export default NavBarLists;