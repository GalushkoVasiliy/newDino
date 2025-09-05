import React, { Component } from 'react';
import { connect } from 'react-redux';

import LoginContainer from '../../login/containers/LoginContainer';
import ShopContainer from './ShopContainer';

class ShopContainerWithAuth extends Component {
  render() {
    const { accessToken } = this.props;

    if (!accessToken || accessToken.length === 0) {
      return <LoginContainer openShopHome={true} />;
    }

    return <ShopContainer />;
  }
}

const mapStateToProps = ({ UserReducer }) => {
  const { accessToken } = UserReducer;
  return { accessToken };
};

export default connect(mapStateToProps)(ShopContainerWithAuth);
