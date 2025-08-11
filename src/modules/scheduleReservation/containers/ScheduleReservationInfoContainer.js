import React, { Component } from 'react';

import {StyleSheet, View, Text} from 'react-native';
import {connect} from 'react-redux';
import {Button} from 'react-native-elements';
import moment from 'moment';

// Actions
import {
  apiPostCancelScheduleReservation,
  apiPostStartScheduleReservation,
  apiPutRenewScheduleReservation,
  setScheduleReservation,
  timeCancel,
  timeStart
} from 'modules/scheduleReservation/ScheduleReservationAction';

// Resources
import {strings} from 'resources/locales/i18n';
import {Buttons, Texts} from 'resources/styles/index';
import {Shipping} from '../../checkout/CheckoutType';
import Color from 'resources/values/Color';


class ScheduleReservationInfoContainer extends Component {

  render() {
    const { scheduleSelect } = this.props;
    const {date, start_time, end_time } = scheduleSelect;
    return (
      <View style={styles.container}>
        <View style={styles.containerFirst}>
          <Text style={[Texts.alignCenter, Texts.textNormal]}>
            {strings('scheduleReservation.timeZone')}
          </Text>

          <Text
            style={[
              Texts.alignCenter,
              Texts.textNormal,
              styles.textWeight,
              styles.textMargin,
              Texts.textColorPrimary,
            ]}
          >
            {`${date}, ${start_time} - ${end_time}`}
          </Text>

          <Text style={[Texts.alignCenter, Texts.title, Texts.textColorPrimary,]}>
            {this._getTypeDelivery()}
          </Text>
        </View>

        <View style={styles.containerSecond}>
          <Text style={[Texts.alignCenter, Texts.textNormal, {fontWeight: '800' }]}>
            {strings('scheduleReservation.reservationExpire')}
          </Text>

          <Text style={[Texts.alignCenter, Texts.title, styles.textMargin, Texts.textColorPrimary, {fontWeight: '800' }]}>
            {this.renderTime()}
          </Text>

          {this.renderButtonStartOrRenew()}
          {this.renderButtonCancelOrBack()}
        </View>
      </View>
    );
  }

  renderTime(){
    const { scheduleReservation, timeScheduleReservation, time } = this.props;
    if (scheduleReservation !== undefined && time !== ''){
      return time
    }

    return moment("2015-01-01").startOf('day')
      .minute(timeScheduleReservation)
      .format('HH:mm:ss')
  }

  renderButtonStartOrRenew(){
    const { scheduleReservation } = this.props;
    if (scheduleReservation === undefined){
      return this.renderButtonStart();
    }
    return this.renderButtonRenew();
  }

  renderButtonCancelOrBack(){
    const { idInterval } = this.props;
    if (idInterval !== undefined){
      return this.renderButtonCancel();
    }
    return this.renderButtonGoBack();
  }

  renderButtonCancel() {
    const { isLoadingCancel, idInterval } = this.props;
    return (
      <View style={styles.containerButtons}>
        <Button
          title={ !isLoadingCancel ? strings('button.cancel') : '' }
          containerViewStyle={[Buttons.containerButtonAllWidth]}
          buttonStyle={[Buttons.buttonWhitePrimaryBorder]}
          textStyle={[Texts.textColorPrimary]}
          loading={isLoadingCancel}
          color={Color.primary}
          onPress={!isLoadingCancel ? () => this._timeCancel() : null}
          disabled={ idInterval === undefined}
        />
      </View>
    );
  }

  renderButtonGoBack() {
    return (
      <View style={styles.containerButtons}>
        <Button
          title={ strings('button.back') }
          buttonStyle={[Buttons.buttonWhitePrimaryBorder]}
          textStyle={[Texts.textColorPrimary]}
          onPress={() => this._goBack() }
          containerViewStyle={[Buttons.containerButtonAllWidth]}
        />
      </View>
    );
  }

  renderButtonStart() {
    const { isLoadingStart } = this.props;
    return (
      <View style={styles.containerButtons}>
        <Button
          title={ !isLoadingStart ? strings('button.bookNewSchedule') : '' }
          textStyle={Buttons.buttonText}
          buttonStyle={Buttons.buttonPrimary}
          loading={isLoadingStart}
          onPress={!isLoadingStart ? () => this._timeStart() : null}
          containerViewStyle={[Buttons.containerButtonAllWidth]}
        />
      </View>
    );
  }

  renderButtonRenew() {
    const { isLoadingRenew, timeslotRenewMax, scheduleReservation } = this.props;
    return (
      <View style={styles.containerButtons}>
        <Button
          disabled={ timeslotRenewMax === scheduleReservation.renew_count}
          title={ !isLoadingRenew ? strings('button.renewNow') : '' }
          textStyle={Buttons.buttonText}
          buttonStyle={Buttons.buttonPrimary}
          loading={isLoadingRenew}
          onPress={!isLoadingRenew ? () => this._timeRenew() : null}
          containerViewStyle={[Buttons.containerButtonAllWidth]}
        />
      </View>
    );
  }

  /** PRIVATE METHODS **/
  _apiStartScheduleReservation = () => {
    this.props.apiPostStartScheduleReservation(this.props);
  };

  _apiStopScheduleReservation = () => {
    this.props.apiPostCancelScheduleReservation(this.props);
  };

  _apiRenewScheduleReservation = () => {
    this.props.apiPutRenewScheduleReservation(this.props);
  };

  _getTypeDelivery(){
    const {shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle} = this.props;

    if(shippingMethod === Shipping.DELIVERY){
      return deliveryTitle
    }

    if(shippingMethod === Shipping.PICKUP){
      return pickupTitle
    }

    if(shippingMethod === Shipping.PICKUPPOINTS){
      return pickupPointsTitle
    }

  }

  _goBack(){
    this.props.setScheduleReservation();
  }

  _timeCancel(){
    this._apiStopScheduleReservation()
  }

  _timeStart(){
    this._apiStartScheduleReservation();
  }

  _timeRenew(){
    this._apiRenewScheduleReservation()
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  containerButtons: {
    width: '80%',
  },
  containerFirst: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  containerSecond: {
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  textMargin: {
    marginTop: 15,
    marginBottom: 0,
  },
  textWeight: {
    fontWeight: '800',
  }
});
const mapStateToProps = ({ AppReducer, ScheduleReservationReducer, UserReducer }) => {
  const {timeScheduleReservation, timeslotRenewMax} = AppReducer;
  const { time, idInterval, scheduleReservation, scheduleSelect, isLoadingStart,
    isLoadingCancel, isLoadingRenew, shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle } = ScheduleReservationReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    timeScheduleReservation, timeslotRenewMax,
    time, idInterval, isLoadingStart, isLoadingCancel, isLoadingRenew,
    scheduleReservation, scheduleSelect, shippingMethod, deliveryTitle, pickupTitle, pickupPointsTitle,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiPostCancelScheduleReservation,
  apiPostStartScheduleReservation,
  apiPutRenewScheduleReservation,
  timeStart,
  timeCancel,
  setScheduleReservation
};

export default connect(mapStateToProps, mapStateToPropsAction)(ScheduleReservationInfoContainer);

