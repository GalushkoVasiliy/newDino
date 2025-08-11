import React, { Component } from 'react';
import {Animated, ScrollView, StyleSheet, Text, View} from 'react-native';

// Components
import { FloatingCloseButton } from 'components';

// Resources
import { strings } from 'resources/locales/i18n';
import { Style, Texts } from 'resources/styles'
import Color from 'resources/values/Color';
import Routing from 'Routing';

const duration = 400;  // 0.4 seconds

class LightBoxCouponConditionsContainer extends Component {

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
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        {this.renderContent()}
      </Animated.View >
    );
  }

  renderContent = () => {
    const { longDescription } = this.props;
    return (
      <View style={styles.containerContent}>
        <View style={{ padding: Style.PADDING, paddingVertical: Style.PADDING_LESS8}}>
          {this.renderHeader()}
        </View>
        <ScrollView style={{flex:1, backgroundColor: Color.white }}>
          <View style={{ padding: Style.PADDING, paddingTop: 0 }}>
            <Text style={[Texts.textNormal, Texts.textColorBlack, styles.title]}>{strings('title.conditions')}</Text>
            <Text style={[Texts.textNormal, Texts.textColorGray]}>
              {longDescription}
            </Text>
          </View>
        </ScrollView>

      </View>
    );
  };

  renderHeader() {
    const { title } = this.props;
    return (
      <>
        <Text style={[Texts.title, Texts.textColorWhite, {width: '90%', marginBottom: 0}]}>{title}</Text>
        <FloatingCloseButton
          containerStyle={styles.containerCloseButton}
          imageStyle={{ tintColor: Color.white }}
          onPress={() => this._closeMessage()}
        />
      </>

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

  _closeMessage = () => {
    this._animationEnd()
  };

  _close = () => {
    Routing.pop();
  };
}

const height = Style.DEVICE_HEIGHT / 3;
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
    backgroundColor: Color.primary,
    //padding: Style.PADDING,
  },
  title: {
    fontWeight: "600",
    paddingTop: Style.PADDING_LESS8,
    marginBottom: 0
  }
});


export default LightBoxCouponConditionsContainer;
