export const getNotificationActionType = notification => {
  const data = getNotificationData(notification);
  return data && data.action_type ? data.action_type : '';
};

export const getNotificationData = notification => {

  if (notification && notification.data){
    return notification.data
  } else if (notification){
    return notification
  } else {
    return null
  }
};

export const getNotificationDataEntityId = notification => {
  const data = getNotificationData(notification);
  return data && data.entity_id ? data.entity_id : '';
};

export const getNotificationDataInternalLink = notification => {
  const data = getNotificationData(notification);
  return data && data.internal_link ? data.internal_link : '';
};
export const getNotificationDataTypeEntityId = notification => {
  const data = getNotificationData(notification);
  return data && data.purchase_type ? data.purchase_type : '';
};

export const getNotificationDataWebLink = notification => {
  const data = getNotificationData(notification);
  return data && data.web_link ? data.web_link : '';
};

export const getNotificationForeground = notification => {
  return notification && notification.foreground ? notification.foreground : '';
};

export const getNotificationMessage = notification => {
  return notification && notification.message ? notification.message : '';
};
