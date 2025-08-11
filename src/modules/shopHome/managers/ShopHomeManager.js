
export const getDigitalTicketEnabled = (data) => {
  return data && data.digital_ticket_enabled ? data.digital_ticket_enabled : false;
};

export const getHasAffluenceInfo = (data) => {
  return data && data.has_affluence_info ? data.has_affluence_info : false;
};

export const getDinoTurnEnabled = (data) => {
  return data && data.dinoturno_enabled ? data.dinoturno_enabled : false;
};

export const getDinoTurnThreshold = (data) => {
  return data && data.dinoturno_threshold ? data.dinoturno_threshold : 0;
};

export const getName = (data) => {
  return data && data.name ? data.name : '';
};

/* GlobalConfig
export const getWifi = (data) => {
  return data ? data : null;
};

export const getWifiCipherType = (data) => {
  return data && data.cipher_type ? data.cipher_type : '';
};

export const getWifiEnabled = (data) => {
  return data && data.wifi_enabled ? data.wifi_enabled : false;
};

export const getWifiPassword = (data) => {
  return data && data.password ? data.password : '';
};

export const getWifiSSID = (data) => {
  return data && data.ssid ? data.ssid : '';
};
*/

export const getWifi = (data) => {
  return data && data.wifi ? data.wifi : null;
};

export const getWifiCipherType = (data) => {
  return data && data.wifi && data.wifi.cipher_type ? data.wifi.cipher_type : '';
};

export const getWifiEnabled = (data) => {
  return data && data.wifi_enabled ? data.wifi_enabled : false;
};

export const getWifiPassword = (data) => {
  return data && data.wifi && data.wifi.password ? data.wifi.password : '';
};

export const getWifiSSID = (data) => {
  return data && data.wifi && data.wifi.ssid ? data.wifi.ssid : '';
};

export const getWifiNewSSID = (data) => {
  return data && data.new_ssid && data.new_ssid ? data.new_ssid : '';
};

export const getX360Enable = (data) => {
  return data && data.x360_enabled ? data.x360_enabled : false;
};

export const getShopX360 = (data) => {
  const shopX360 = [];
  data.map((item)=>{
    if(item.x360_enabled){
      shopX360.push(item)
    }
  });
  return shopX360 ;
};

export const getShopFastPass = (data) => {
  const shopX360FastPass = [];
  data.map((item)=>{
    if(item.has_affluence_info ){
      shopX360FastPass.push(item)
    }
  });
  return shopX360FastPass ;
};
