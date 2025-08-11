import React, { Component } from 'react';
import { connect } from 'react-redux';

// Components
import MyAccountUserLoggedContainer from '../myAccount/MyAccountUserLoggedContainer';

// Resources
import Routing from '../../Routing';

class MyAccountContainer extends Component {
  componentWillMount() {
    /*Actions.refresh({
      navBar: NavBarTitle
    });*/
    // const { accessToken } = this.props;
    //
    // // No exists previous user logged
    // if (!accessToken) {
    //   Routing.route(Routing.login, { type: 'replace' });
    // }
  }

  // componentDidUpdate(prevProps, prevState) {
  /*const { accessToken } = this.props;
    const title = (accessToken) ? strings('title.myAccount') : strings('title.identify');
    if (prevProps.title !== title) {
      Actions.refresh({
        title: title
      })
    }*/
  // }

  render() {
    /*    const { accessToken } = this.props;

    // No exists previous user logged
    if (!accessToken) {
      Routing.route(Routing.login, { type: 'replace' });
    }*/

    return <MyAccountUserLoggedContainer />;
  }
}

const mapStateToProps = ({ UserReducer }) => {
  const { accessToken } = UserReducer;
  return { accessToken };
};

export default connect(mapStateToProps, null)(MyAccountContainer);
