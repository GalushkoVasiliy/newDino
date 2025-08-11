import React, { Component } from 'react';
import {connect} from 'react-redux';

// Actions
import {
  apiGetScheduleReservation,
  clearScheduleReservation,
  setScheduleSelect,
} from 'modules/scheduleReservation/ScheduleReservationAction';

// Containers
import ScheduleReservationTableContainer from './ScheduleReservationTableContainer';
import ScheduleReservationInfoContainer from './ScheduleReservationInfoContainer';

// Managers
import {getElementSelect} from '../ManagerScheduleReservation';


class ScheduleReservationContainer extends Component {

  componentWillMount() {
    this.props.clearScheduleReservation();
    if (this._userIsLoading()) {
      this._apiGetScheduleReservation();
      this._getScheduleReservation();
    }
  }

  render() {
    if (this._userIsLoading()) {
      this._getScheduleReservation();
    }
    return this.renderView();
  }

  renderView(){
    const { scheduleSelect } = this.props;
    if ( !this._userIsLoading || scheduleSelect === undefined){
      return (<ScheduleReservationTableContainer/>)
    }
    return <ScheduleReservationInfoContainer/>
  }

  /** PRIVATE METHODS **/
  _apiGetScheduleReservation = () => {
    this.props.apiGetScheduleReservation(this.props);
  };

  _getScheduleReservation = () => {
    const {delivery, pickup, scheduleReservation} = this.props;
    if (scheduleReservation !== undefined && delivery.length !== 0 && delivery.length !== 0 ){
      const { booked_for, timeslot_id } = scheduleReservation;
      let elemetSelect = getElementSelect(delivery, pickup, timeslot_id, booked_for);
      if (elemetSelect !== undefined){
        this.props.setScheduleSelect(elemetSelect);
      }
    }
  };

  _userIsLoading(){
    const { accessToken } = this.props;
    return (accessToken && accessToken.length > 0);
  };
}

const mapStateToProps = ({ AppReducer, UserReducer, ScheduleReservationReducer }) => {
  const { scheduleSelect, delivery, pickup, scheduleReservation } = ScheduleReservationReducer;
  const { accessToken, storeCode } = UserReducer;
  return {
    scheduleSelect, delivery, pickup, scheduleReservation,
    accessToken, storeCode
  };
};

const mapStateToPropsAction = {
  apiGetScheduleReservation,
  clearScheduleReservation,
  setScheduleSelect
};

export default connect(mapStateToProps, mapStateToPropsAction)(ScheduleReservationContainer);
