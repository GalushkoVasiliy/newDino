import React, { Component } from 'react';
import {
  Animated,
  StyleSheet,
  Text,
  View
} from 'react-native';

// Resources
import {Style, Texts} from '../../resources/styles'
import Color from '../../resources/values/Color';
import Routing from '../../Routing';
import {strings} from '../../resources/locales/i18n';
import {connect} from 'react-redux';
import {Shipping} from '../checkout/CheckoutType';


const duration = 400;  // 0.4 seconds
const TIMEOUT  = 5000; // 5 seconds
let closed = false;

class LightBoxScheduleReservationInfo extends Component {

  constructor(props) {
    super(props);
    this.state = {
      opacity: new Animated.Value(0),
    };
    closed = false;
  }

  componentDidMount() {
    this._animationStart();

    // Close LightBox after TIMEOUT
    let id = setTimeout(() => {
      if (!closed) {
        this._animationEnd();
      }
    }, TIMEOUT);
    this.setState({idInterval: id});
  }

  render() {
    return (
      this.renderView()
    );
  }

  renderView = () => {
    const {scheduleSelect} = this.props;
    if (scheduleSelect !== undefined) {
      return (
        <Animated.View style={[styles.container, {opacity: this.state.opacity}]}>
          {this.renderInfo()}
        </Animated.View>
      )
    }

    clearInterval(this.state.idInterval);
    Routing.pop();
    return (<View/>)
  };


  renderInfo = () => {
    const {scheduleSelect, timeScheduleReservation} = this.props;
    if (scheduleSelect !== undefined) {
      const {date, end_time, start_time, typeDelivery} = scheduleSelect;
      return (
        <View style={styles.containerContent}>
          <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter]}>
            {strings('lightboxSchedule.messageRenew', {min: timeScheduleReservation})}
          </Text>

          <Text style={[Texts.textNormal, Texts.textColorBlack, Texts.alignCenter, styles.textBold]}>
            {`${date}, ${start_time} - ${end_time}\n${this._getTypeDelivery()}`}
          </Text>
        </View>
      )
    }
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
    closed = true;
    Routing.pop();
  };

  _getTypeDelivery() {
    const {shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle} = this.props;

    if (shippingMethod === Shipping.DELIVERY) {
      return deliveryTitle
    }

    if (shippingMethod === Shipping.PICKUP) {
      return pickupTitle
    }

    if (shippingMethod === Shipping.PICKUPPOINTS) {
      return pickupPointsTitle
    }
  }
}

const height   = Style.DEVICE_HEIGHT / 4;
const width    = Style.DEVICE_WIDTH;
const iconSize = 30;
const styles = StyleSheet.create({
  buttonClose: {
    height: iconSize,
    width: iconSize,
    resizeMode: 'contain',
    tintColor: Color.white,
  },
  container: {
    flex: 1,
    width: width,
    height: height,
    backgroundColor: Color.white,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    justifyContent: 'flex-start',
    borderBottomWidth: 2,
    borderBottomColor: Color.darkGrey,
  },
  containerCloseButton: {
    position: 'absolute',
    top: 0,
    left: 0,
    padding: 10
  },
  containerButtom: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerContent: {
    flex: 0.8,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  containerSafeArea: {
    flex: 1,
    marginTop: Style.PADDING_TOP_SAFE_AREA
  },
  textBold: {
    fontWeight: '800'
  }
});

const mapStateToProps = ({ AppReducer, UserReducer, ScheduleReservationReducer }) => {
  const { accessToken } = UserReducer;
  const { scheduleSelect, shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle } = ScheduleReservationReducer;
  const { timeScheduleReservation } = AppReducer;
  return { accessToken, scheduleSelect, timeScheduleReservation, shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle  };
};

export default connect(mapStateToProps, null)(LightBoxScheduleReservationInfo);