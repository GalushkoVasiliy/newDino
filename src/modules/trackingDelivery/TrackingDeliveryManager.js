export const getLabelStep = (data) => {
  if (data){
    return data.map((item) => {
      return item.label;
    });
  }
  return []
};

export const getShippingStatus = (data) => {
  return data && data.shipping_status ? data.shipping_status : '';
};

export const getShippingStatusPosition = (data, currentShippingStatus) => {
  if (data){
    let status = 0;
    data.map((item) => {
      if(item.status === currentShippingStatus){
        status = item.position;
      }
    });
    return status;
  }
  return ''
};

export const getShippingStatusOpenShippingTab = (data, currentShippingStatus) => {
  if (data){
    let status = 0;
    data.map((item) => {
      if(item.status === currentShippingStatus){
        status = item.open_shipping_tab;
      }
    });
    return status === 1;
  }
  return ''
};

export const getShippingStatusItem = (data, currentShippingStatus) => {
  if (data){
    let status = null;
    data.map((item) => {
      if(item.status === currentShippingStatus){
        status = item;
      }
    });
    return status ;
  }
  return ''
};
export const getTopBarMessage = (data) => {
  return data && data.topbar_message ? data.topbar_message : "";
};

export const getTopBarTitle = (data) => {
  return data && data.topbar_title ? data.topbar_title : "";
};

export const getOnlineOrder = (data) => {
  return data && data.online_order && data.online_order === '1';
};

export const getId = (data) => {
  return data && data.id ? data.id : "";
};

export const getIncrementId = (data) => {
  return data && data.increment_id ? data.increment_id : '';
};

export const getShowTopBarButton = (data) => {
  return data && data.show_topbar_button ? data.show_topbar_button : '';
};
