import React, {Component} from 'react';
import {View, StyleSheet, Text} from 'react-native';
import {Button} from 'react-native-elements';
import {connect} from 'react-redux';

// Actions
import {
  apiGetShippingTracking,
  getTimeMessage,
  setTrackingDeliveryState
} from '../TrackingDeliveryActions';

// Components
import {FloatingCloseButton} from 'components';
import Routing from 'Routing';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Style, Texts} from 'resources/styles';
import Color from 'resources/values/Color';

class LightBoxTrackingDeliveryContainer extends Component {

  componentDidMount() {
    this.props.apiGetShippingTracking(this.props);
  }

  render() {
    return (
      <View style={styles.container}>
        {this.renderButtonClose()}
        {this.renderText()}
        {this.renderButton()}
      </View>
    );
  }

  renderButton() {
    // TODO cambiar tiempo por uno que no sea dummy
    const {dataDelivery} = this.props;
    const timeMessage = getTimeMessage(dataDelivery);

    return(
      <Button
        title={timeMessage}
        containerStyle={styles.containerButton}
        buttonStyle={[Buttons.buttonWhitePrimaryBorder, {marginTop: 0}]}
        textStyle={[Texts.textColorPrimary]}
        color={Color.primary}
        onPress={() => this._onPressMaps()}
      />
    );
  }

  renderButtonClose() {
    return (
      <FloatingCloseButton
        containerStyle={styles.containerCloseButton}
        imageStyle={styles.imageClose}
      />
    );
  };

  renderText() {
    const {shippingTopBarMessage} = this.props;
    return (
      <View style={styles.containerContent}>
        <View style={styles.containerText}>
          <Text style={[Texts.textNormal, Texts.textColorWhite, Texts.alignCenter]}>
            {shippingTopBarMessage}
          </Text>
        </View>
      </View>
    );
  }

  _onPressMaps = () => {

    Routing.pop();
    Routing.route(Routing.mapsTrackingDelivery);


    //Mandar datos para pintar el mapa.
  };
}
const height = Style.DEVICE_HEIGHT / 5;
const width  = Style.DEVICE_WIDTH;
const styles = StyleSheet.create({
  container: {
    width: width,
    height: height,
    backgroundColor: Color.primary,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-start',
  },
  containerButton: {
    width: '100%',
    alignItems: 'center',
  },
  containerCloseButton: {
    flex: 0.2,
    position: 'absolute',
    backgroundColor: 'white',
    marginTop: Style.PADDING,
    marginRight: Style.PADDING,
    padding: 10,
    borderRadius: 25,
  },
  containerContent: {
    flex: 0.8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  containerText: {
    flex:1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageClose: {
    tintColor: Color.black,
  },
});

const mapStateToProps = ({ AppReducer, TrackingDeliveryReducer}) => {
  const { shippingTopBarMessage } = AppReducer;
  const { dataDelivery } = TrackingDeliveryReducer;
  return { shippingTopBarMessage, dataDelivery };
};

const mapStateToPropsAction = {
  apiGetShippingTracking,
  setTrackingDeliveryState
};

export default connect(mapStateToProps, mapStateToPropsAction)(LightBoxTrackingDeliveryContainer);
