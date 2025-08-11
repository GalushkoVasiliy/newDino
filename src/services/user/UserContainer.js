import React, { Component } from 'react';
import {
  View
} from 'react-native';
import { connect } from 'react-redux';

// Actions
import {
  setUserLogout
} from './UserAction';

// Resources
import Routing from '../../Routing';

class UserContainer extends Component{

  componentWillMount() {
    this._checkActions();
  }

  render() {
    return (
      <View/>
    )
  }

  /** PRIVATE METHODS **/
  _checkActions = async() => {
    const { logout } = this.props;

    // Another view ask a logout
    if (logout) {
      console.log("UserContainer - Logout: ", logout);
      await this.props.setUserLogout();
      Routing.route(Routing.drawer, { type: 'reset' });  // Reload app
    }
  }
}

const mapStateToPropsAction = {
  setUserLogout
};

export default connect(null, mapStateToPropsAction)(UserContainer);