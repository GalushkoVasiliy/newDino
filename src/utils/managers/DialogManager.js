import React from 'react';
import { Alert } from 'react-native';
import { strings } from '../../resources/locales/i18n';

export default class DialogManager {
  static singleAlert = message => {
    return Alert.alert(
      '',
      message,
      [{ text: strings('button.accept'), onPress: () => {} }],
      { cancelable: false },
    );
  };

  static singleAlertOneButton = (title, message, callbackOK) => {
    return Alert.alert(
      title !== '' ? title : '',
      message,
      [{ text: strings('button.accept'), onPress: callbackOK }],
      { cancelable: false },
    );
  };

  static singleAlertTwoButtons = (
    title,
    message,
    cancelButton,
    okButton,
    callbackCancel,
    callbackOK,
  ) => {
    return Alert.alert(
      title || '',
      message,
      [
        { text: cancelButton, onPress: callbackCancel, style: 'cancel' },
        { text: okButton, onPress: callbackOK },
      ],
      { cancelable: false },
    );
  };
}
