import React, { Component } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

// Components
import { FloatingCloseButton } from 'components';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles'
import Color from 'resources/values/Color';
import Routing from 'Routing';

const duration = 400;  // 0.4 seconds

class LightBoxDeleteCardModalContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0),
    };
  }

  componentDidMount() {
    this._animationStart();
  }

  render() {
    console.warn(this.props)
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        <View style={styles.containerContent}>
          {this.renderHeader()}
          <Text style={[Texts.textNormal, Texts.alignCenter, { fontSize: Style.FONT_SIZE_TITLE, color: Color.grayBanner }]}>{strings('lightBoxDeleteCard.areYouSure')} </Text>
          <TouchableOpacity onPress={() => this._deleteCard()} style={styles.deleteButton}>
            <Text style={[Texts.textNormal, Texts.textColorSecond, { textDecorationLine: 'underline' }]}>{strings('lightBoxDeleteCard.deleteCard')} </Text>
          </TouchableOpacity>
        </View>
      </Animated.View >
    );
  }

  renderHeader() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        onPress={() => this._animationEnd()}
      />
    )
  };

  /** PRIVATE METHODS **/
  _animationEnd = () => {
    Animated.timing(this.state.opacity, {
      duration: duration,
      toValue: 0,
    }).start((finished) => {
      finished && this._close()
    });
  };

  _animationStart = () => {
    Animated.timing(this.state.opacity, {
      duration: duration,
      toValue: 1,
    }).start();
  };

  _close = () => {
    Routing.pop();
  };

  async _deleteCard() {
    const { deleteCard } = this.props;
    await deleteCard();
    this._close();
  }
}

const height = Style.DEVICE_HEIGHT / 2;
const width = Style.DEVICE_WIDTH / 1.1;
const iconSize = 30;
const styles = StyleSheet.create({
  buttonClose: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: Color.black,
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(00,00,00,0.8)',
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    right: 0,
    padding: 10
  },
  containerContent: {
    width: width,
    height: height,
    backgroundColor: Color.white,
    justifyContent: 'center',
    alignItems: 'center',
    padding: Style.PADDING,
  },
  containerSafeArea: {
    flex: 1,
    marginTop: Style.PADDING_TOP_SAFE_AREA
  },
  deleteButton: {
    padding: Style.PADDING,
    marginTop: Style.PADDING
  }
});

export default LightBoxDeleteCardModalContainer;