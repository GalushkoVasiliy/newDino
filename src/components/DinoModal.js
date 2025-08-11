import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Color from '../resources/values/Color';

const ShortModal = ({
  children,
  modalBackgroundColor = Color.translucentModalBackground,
}) => {
  return (
    <View
      style={[
        styles.centeredView,
        {
          backgroundColor: modalBackgroundColor,
        },
      ]}>
      <View style={styles.modalView}>
        {children || <Text style={styles.modalText}>Hello World!</Text>}
      </View>
    </View>
  );
};

export function DinoModal({
  isModalOpen,
  onClose,
  fullScreenModal,
  presentationStyle,
  children,
}) {
  return (
    <Modal
      animationType="slide"
      transparent={!presentationStyle}
      visible={isModalOpen}
      presentationStyle={presentationStyle}
      onRequestClose={() => {
        onClose();
      }}>
      {fullScreenModal ? children : <ShortModal>{children}</ShortModal>}
    </Modal>
  );
}

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    margin: 20,
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 35,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  textStyle: {
    color: 'white',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalText: {
    marginBottom: 15,
    textAlign: 'center',
  },
});
