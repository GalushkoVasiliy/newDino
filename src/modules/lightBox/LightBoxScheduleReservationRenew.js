import React, { Component } from 'react';
import {Animated, StyleSheet, Text, View} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';

// Actions
import {apiPutRenewScheduleReservation} from 'modules/scheduleReservation/ScheduleReservationAction';

// Resources
import { Buttons, Forms, Style, Texts } from 'resources/styles'
import {strings} from 'resources/locales/i18n';
import Color from 'resources/values/Color';
import Routing from 'Routing';

const duration = 400;  // 0.4 seconds
const TIMEOUT  = 5000; // 5 seconds
let closed = false;

class LightBoxScheduleReservationRenew extends Component {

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
    setTimeout(() => {
      if (!closed) {
        this._animationEnd();
      }
    }, TIMEOUT);
  }

  render() {
    return (
      <Animated.View style={[styles.container, { opacity: this.state.opacity }]}>
        {this.renderText()}
        {this.renderButton()}
      </Animated.View >
    );
  }

  renderText = () => {
    return (
      <View style={styles.containerContent}>
        <Text style={ [Texts.textNormal, Texts.textColorBlack, Texts.alignCenter] }>
          {strings('lightboxSchedule.messageExpire')}
        </Text>
      </View>
    );
  };

  renderButton(){
    const { isLoadingRenew, timeslotRenewMax, scheduleReservation } = this.props;
    return (
      <View style={ [Forms.width15, styles.containerButtom] }>
        <Button
          title={!isLoadingRenew ? strings('button.renew') : '' }
          textStyle={[styles.buttonText, Texts.textColorPrimary]}
          buttonStyle={[
            Buttons.buttonWhitePrimaryBorder,
          ]}
          disabledStyle={[Buttons.buttonGrayGrayBorderDisabled, styles.containerAlignCenter]}
          disabledTextStyle={[styles.buttonText,Texts.textColorGrayDisabled]}
          disabled={ timeslotRenewMax === scheduleReservation.renew_count}
          loading={isLoadingRenew}
          color={Color.primary}
          onPress={() => !isLoadingRenew ? this._apiRenewScheduleReservation() : null }
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiRenewScheduleReservation = async() => {
    closed = true;
    await this.props.apiPutRenewScheduleReservation(this.props);
  };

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
    alignSelf: 'center'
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

const mapStateToProps = ({ AppReducer, ScheduleReservationReducer, UserReducer }) => {
  const { timeScheduleReservation, timeslotRenewMax } = AppReducer;
  const { scheduleReservation, idInterval, isLoadingRenew  } = ScheduleReservationReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    timeScheduleReservation, timeslotRenewMax,
    scheduleReservation, idInterval, isLoadingRenew,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiPutRenewScheduleReservation
};

export default connect(mapStateToProps, mapStateToPropsAction)(LightBoxScheduleReservationRenew);