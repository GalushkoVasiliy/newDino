import React, { useEffect } from 'react';
import { connect } from 'react-redux';
import MyAccountUserLoggedContainer from './MyAccountUserLoggedContainer';

const MyAccountContainer = (props) => {
  const { accessToken } = props;

  useEffect(() => {
    
  }, [accessToken])

  return (
    <MyAccountUserLoggedContainer />
  );
}

const mapStateToProps = ({ UserReducer }) => {
  const { accessToken } = UserReducer;
  return { accessToken };
};

export default connect(mapStateToProps, null)(MyAccountContainer);
