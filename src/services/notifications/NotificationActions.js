import { AppState, Linking, Platform } from 'react-native';
// import PushNotification from 'react-native-push-notification';
// import PushNotificationIOS from '@react-native-community/push-notification-ios';

// Managers
// import {
//   getNotificationActionType,
//   getNotificationDataEntityId,
//   getNotificationDataInternalLink,
//   getNotificationDataWebLink,
//   getNotificationForeground,
//   getNotificationMessage,
// } from 'services/notifications/NotificationManager';

// Resources
// import { strings } from 'resources/locales/i18n';

// // Services
// import { notificationType } from 'services/notifications/NotificationTypes';

// // Utils
// import DialogManager from 'utils/managers/DialogManager';
// import Routing from '../../Routing';
// import { set360StoreCode, userLocalized } from '../beacons/BeaconsActions';
// import { getNotificationData } from './NotificationManager';
// import { getNotificationDataTypeEntityId } from './NotificationManager';

export const onNotification = (props, notification, callbackFinish) => {
  // const { accessToken } = props;
  // const foreground = getNotificationForeground(notification);
  // const message = getNotificationMessage(notification);
  // const type = getNotificationActionType(notification);

  // switch (type) {
  //   case notificationType.APP_LINK:
  //     const dataEntityId = getNotificationDataEntityId(notification);
  //     const dataInternalLink = getNotificationDataInternalLink(notification);
  //     const typeEntityId = getNotificationDataTypeEntityId(notification);

  //     if (foreground || callbackFinish) {
  //       return Routing.route(Routing.lightBoxNotification, {
  //         dataInternalLink,
  //         typeEntityId,
  //         dataEntityId,
  //         message,
  //         foreground,
  //       });
  //     }

  //     break;

  //   case notificationType.NORMAL:
  //     // TODO
  //     break;

  //   case notificationType.WEB_LINK:
  //     const dataWebLink = getNotificationDataWebLink(notification);

  //     if (foreground === true) {
  //       return DialogManager.singleAlertTwoButtons(
  //         '',
  //         message,
  //         strings('button.cancel'),
  //         strings('button.accept'),
  //         () => {},
  //         () =>
  //           Linking.openURL(dataWebLink).catch(error =>
  //             console.error('An error occurred', error),
  //           ),
  //       );
  //     }

  //     return Linking.openURL(dataWebLink).catch(error =>
  //       console.error('An error occurred', error),
  //     );

  //   default:
  //     if (Platform.OS === 'ios' && notification && notification.finish) {
  //       notification.finish(PushNotificationIOS.FetchResult.NoData);
  //       break;
  //     }
  //     if (message) {
  //       showAlert(message);
  //     }
  // }
};

export const sendLocalNotificationBeaconDiscovered = (
  props,
  message,
  options,
) => {
  // Local notification on Android when App is in foreground

  // console.log('AppState.currentState', AppState.currentState);
  // if (AppState.currentState === 'active') {
  //   if (__DEV__) {
  //     console.log('App is in foreground!');
  //   }
  //   return onNotification(props, options, null);
  // }

  // PushNotification.localNotificationSchedule({
  //   date: new Date(Date.now()), // now
  //   ...options,
  // });
};

export const showAlert = message => {
  if (!message) {
    return;
  }

  // DialogManager.singleAlert(message);
};

export const intervalRoutingUserView = routingView => async dispatch => {
  let IdInterval = setInterval(
    () => dispatch(routingUserView(routingView, IdInterval)),
    500,
  );
};

const routingUserView =
  (routingView, IdInterval) => async (dispatch, getState) => {
    const { appIsReady } = getState().AppReducer;
    if (!appIsReady) {
      return;
    }
    clearInterval(IdInterval);
    routingView();
  };
