import React, { Component } from 'react';
import {Animated, StyleSheet, View} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {apiGetDeliveryZone} from '../postalCode/PostalCodeActions';

// Components
import {FloatingCloseButton} from 'components';
import PostalCodeShopsContainer from 'modules/postalCode/containers/PostalCodeShopsContainer';

// Resources
import {strings} from 'resources/locales/i18n';
import {Style, Texts} from 'resources/styles'
import Color from 'resources/values/Color';
import Routing from 'Routing';

// Utils
import DialogManager from 'utils/managers/DialogManager';

const duration = 400;  // 0.4 seconds

class LightBoxShopsContainer extends Component {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0),
    };
  }

  componentDidMount() {
    this._animationStart();
    this._apiGetDeliveryZones();
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        {this.renderContent()}
      </Animated.View >
    );
  }

  renderContent = () => {
    return (
      <View style={styles.containerContent}>
        <PostalCodeShopsContainer
          onSelectDeliveryZoneEnd={(item) => this._onSelectDeliveryZoneEnd(item)}
        />
        {this.renderHeader()}
      </View>
    );
  };

  renderHeader() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        onPress={() => this._closeMessage(true)}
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

  _apiGetDeliveryZones = () => {
    this.props.apiGetDeliveryZone(
      this.props,
      () => {},
      () => {}
    );
  };

  _closeMessage = (showWarningMessage) => {
    let title   = strings('title.customerUpdated');
    let message = strings('lightBox.messageCustomerUpdated');

    // User close LightBox without select any options
    if (showWarningMessage) {
      title   = strings('title.warning');
      message = strings('lightBox.messageWarning');
    }

    DialogManager.singleAlertOneButton(
      title,
      message,
      () => {this._animationEnd()}
    );
  };

  _close = () => {
    Routing.popTo(Routing.addresses);
  };

  _onSelectDeliveryZoneEnd = async(item) => {
    this._animationEnd()
  };
}

const height   = Style.DEVICE_HEIGHT / 2;
const width    = Style.DEVICE_WIDTH / 1.1;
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
});

const mapStateToProps = ({ PostalCodeReducer, UserExtraInfoReducer, UserReducer }) => {
  const { postalCode } = PostalCodeReducer;
  const { defaultPickupShop } = UserExtraInfoReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    postalCode,
    defaultPickupShop,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiGetDeliveryZone
};

export default connect(mapStateToProps, mapStateToPropsAction)(LightBoxShopsContainer);