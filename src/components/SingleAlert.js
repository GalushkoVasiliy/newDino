import React from 'react';
import {
  Alert,
  View
} from 'react-native';

const SingleAlert = ({ title, message, buttonOK, callback }) => {

  return(
    <View style={{ flex: 1 }}>
      {
        Alert.alert(
          (title !== "") ? title : "",
          message,
          [
            {
              text: buttonOK,
              style: 'cancel',
              onPress: callback,
            }
          ],
          { cancelable: false }
        )
      }
    </View>
  )
};

export { SingleAlert };
