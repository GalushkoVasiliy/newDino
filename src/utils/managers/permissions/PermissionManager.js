import React from 'react';
import { PermissionsAndroid } from 'react-native';
import { Permission as PermissionTypes } from './PermissionTypes';

export const getPermissionCamera = async (callbackError, callbackSuccess) => {
  const permission = PermissionsAndroid.PERMISSIONS.CAMERA;
  const permissionTag = PermissionTypes.PERMISSION_CAMERA;

  try {
    const status = await PermissionsAndroid.request(permission);
    permissionResult(status, permissionTag, callbackError, callbackSuccess);
  } catch (err) {
    console.warn(err);
  }
};

export const getPermissionNotification = async (
  callbackError,
  callbackSuccess,
) => {
  const permission = 'android.permission.POST_NOTIFICATIONS';
  const permissionTag = PermissionTypes.PERMISSIONS_POST_NOTIFICATIONS;

  try {
    const status = await PermissionsAndroid.request(permission);
    permissionResult(status, permissionTag, callbackError, callbackSuccess);
  } catch (err) {
    console.warn(err);
  }
};

export const getPermissionLocation = async (callbackError, callbackSuccess) => {
  const permission = PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION;
  const permissionTag = PermissionTypes.PERMISSION_LOCATION;

  try {
    const status = await PermissionsAndroid.request(permission);
    permissionResult(status, permissionTag, callbackError, callbackSuccess);
  } catch (err) {
    console.warn(err);
  }
};

/** PRIVATE METHODS **/
const permissionResult = (
  status,
  permission,
  callbackError,
  callbackSuccess,
) => {
  if (status === PermissionsAndroid.RESULTS.GRANTED) {
    console.log('GRANTED: ', permission);
    callbackSuccess(status, permission);
  }
  if (status === PermissionsAndroid.RESULTS.DENIED) {
    console.log('DENIED: ', permission);
    callbackError(status, permission);
  }
};
