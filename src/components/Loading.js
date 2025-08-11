import React from 'react';
import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

const Loading = props => {
  const { transparent, visible, fullScreen, size, color } = props;
  // const sizeType = size && size.length > 0 ? size : 'large';

  // Show loading in modal full screen
  if (fullScreen && fullScreen === true) {
    return (
      <Modal
        transparent={transparent}
        animationType={'none'}
        visible={visible}
        onRequestClose={() => {}}>
        {/*<View style={ styles.modalBackground } >*/}
        {/*<View style={ styles.activityIndicatorWrapper } >*/}
        <ActivityIndicator
          color={color}
          style={styles.activityIndicator}
          size={size}
          animating={visible}
        />
        {/*</View>*/}
        {/*</View>*/}
      </Modal>
    );
  }

  // Show loading over the content
  return (
    <View style={styles.container}>
      <ActivityIndicator
        style={styles.activityIndicator}
        size={size}
        animating={visible}
        color={color}
      />
    </View>
  );
};



Loading.defaultProps = {
  size: 'large',
};

const styles = StyleSheet.create({
  activityIndicator: {
    flex: 1,
    justifyContent: 'center',
  },

  activityIndicatorWrapper: {
    backgroundColor: '#FFFFFF',
    height: 100,
    width: 100,
    borderRadius: 10,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-around',
  },

  container: {
    flex: 1,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
  },

  modalBackground: {
    flex: 1,
    width: '100%',
    height: '100%',
    position: 'absolute',
    alignItems: 'center',
    flexDirection: 'column',
    justifyContent: 'space-around',
    backgroundColor: '#00000040',
  },
});

export { Loading };
