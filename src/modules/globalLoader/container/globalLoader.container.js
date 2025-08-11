import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { connect } from 'react-redux';
import { hideLoader, showLoader } from '../redux';
import Color from '../../../resources/values/Color';

const LoaderFullScreen = () => {
  return (
    <View style={styles.loaderContaiiner}>
      <ActivityIndicator size={'large'} color={Color.primary} />
    </View>
  );
};

const GlobalLoader = props => {
  return (
    <>
      {props?.children || null}
      {props?.isLoading ? <LoaderFullScreen /> : null}
    </>
  );
};

const styles = StyleSheet.create({
  loaderContaiiner: {
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

const mapActionsToProps = {
  showLoader,
  hideLoader,
};
const mapStateToProps = ({ GlobalLoaderReducer }) => {
  const { isLoading } = GlobalLoaderReducer;
  return { isLoading };
};
export default connect(mapStateToProps, mapActionsToProps)(GlobalLoader);
